import { defineCollection, reference } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Use YYYY-MM-DD');

/** A single checkable fact. `value` must stay null unless status is "verified". */
const fact = z
  .object({
    value: z.string().nullable(),
    // site-stated: taken from the app's own website, shown as 'as stated on its website' (not independently verified).
    status: z.enum(['verified', 'site-stated', 'unverified']),
    note: z.string().optional(),
  })
  .refine((f) => f.status !== 'unverified' || f.value === null, {
    message: 'Unverified facts must not carry a value. Put context in `note` instead.',
  });

const source = z
  .object({
    title: z.string(),
    url: z.url().optional(),
    accessed: isoDate,
    // owner-submitted: name supplied by the site owner, not yet observed on a citable public page (no URL).
    kind: z.enum(['official-store', 'developer', 'regulator', 'news', 'third-party-listing', 'search-snippet', 'user-reviews', 'apk-mirror', 'owner-submitted', 'store-unlinked', 'operator-site']),
  })
  .refine((s) => (s.kind === 'owner-submitted') === !s.url, { message: 'owner-submitted sources have no URL; every other source needs one' });

const storeListing = z.object({
  store: z.enum(['Google Play', 'Apple App Store']),
  title: z.string(),
  packageName: z.string(),
  developer: z.string(),
  category: z.string(),
  contentRating: z.string(),
  downloads: z.string().optional(),
  updatedOn: isoDate,
  selfDescription: z.string(),
  // Only listings that state they use no real money may show a "Get the App now" button; the quote is the listing's own words.
  noRealMoney: z.boolean(),
  noRealMoneyQuote: z.string().optional(),
  url: z.url().refine((u) => /^https:\/\/(play\.google\.com|apps\.apple\.com)\//.test(u), 'Only official store URLs are allowed'),
  checkedOn: isoDate,
});

// Approved SEO metadata (docs/metadata-master-audit-2026-12-01.md). Titles render without the site-name suffix.
export const SEO_TOPICS = ['old-apk', 'login-safety', 'promo-codes', 'modded-apk', 'telegram-links', 'withdrawal-help', 'sbi-confusion', 'rummy-rules', 'directory'] as const;
const seo = z.object({
  title: z.string().min(20).max(60),
  description: z.string().min(120).max(160),
  primaryKeyword: z.string(),
  secondaryKeywords: z.array(z.string()).default([]),
  searchPhrases: z.array(z.string()).default([]),
  hook: z.string(),
  topics: z.array(z.enum(SEO_TOPICS)).default([]),
  related: z.array(z.string()).default([]),
  note: z.string().optional(),
  // Direct answers to the searches this profile actually gets (Search Console). Shown open, not folded away.
  // Date the profile text was last edited. Separate from lastChecked, which means the app facts were re-checked.
  updated: isoDate.optional(),
  answers: z.array(z.object({ q: z.string(), a: z.string().min(60) })).default([]),
});

const apps = defineCollection({
  loader: file('src/data/apps.json'),
  schema: z
    .object({
      name: z.string().min(2),
      aliases: z.array(z.string()).default([]),
      category: reference('categories'),
      description: z.string().min(80),
      realMoney: z.enum(['reported-by-third-parties', 'varies-by-product', 'none-on-store', 'no', 'unknown']),
      distribution: z.enum(['apk-reported', 'apk-and-play-namesakes', 'official-store', 'unknown']),
      facts: z.object({ developer: fact, packageName: fact, version: fact, androidRequirement: fact }),
      storeListings: z.array(storeListing).default([]),
      // site-confirmed: a live website under the app's name was found and its own statements recorded.
      verificationStatus: z.enum(['unverified', 'site-confirmed', 'partially-verified', 'verified']),
      editorialNotes: z.array(z.string()).default([]),
      sources: z.array(source).min(1, 'Every app needs at least one source showing where the name was observed.'),
      indexable: z.boolean(),
      addedOn: isoDate,
      lastChecked: isoDate,
      downloadUrl: z.url().optional(),
      // Logo shown on cards and the profile. owner-supplied = provided by the site owner, not checked against a store listing.
      icon: z
        .object({ src: z.string().regex(/^\/icons\/apps\/[a-z0-9-]+\.webp$/), source: z.enum(['owner-supplied', 'official-store']), file: z.string().optional(), note: z.string().optional() })
        .optional(),
      // The app-named .com domain as found (owner's list, checked by us). Shown as unlinked text; not proof of who runs the app.
      website: z
        .object({
          domain: z.string().regex(/^[a-z0-9-]+\.com$/),
          finalHost: z.string().optional(),
          registered: isoDate.optional(),
          registrar: z.string().optional(),
          status: z.enum(['live', 'redirects', 'not-found', 'forbidden', 'for-sale', 'no-response']),
          checkedOn: isoDate,
        })
        .optional(),
      seo: seo.optional(),
    })
    // Thin-content guard: a profile may only be indexed when it carries original editorial findings.
    .refine((a) => !a.indexable || a.editorialNotes.length >= 3, {
      message: 'Indexable profiles need at least 3 editorial notes (original findings).',
    }),
});

const categories = defineCollection({
  loader: file('src/data/categories.json'),
  schema: z.object({ name: z.string(), short: z.string(), description: z.string() }),
});

const articleSource = z.object({
  title: z.string(),
  url: z.url(),
  accessed: isoDate,
  kind: source.shape.kind.optional(),
});

const article = z.object({
  title: z.string().max(70),
  /** false drops the " | IndYonoRummy" ending, for titles that would otherwise pass 65 characters. */
  brandSuffix: z.boolean().default(true),
  description: z.string().min(70).max(165),
  answer: z.string().min(40), // The direct answer shown in the summary box (AEO/GEO).
  published: isoDate,
  updated: isoDate,
  author: z.string().default('IndYonoRummy Editorial Desk'),
  relatedApps: z.array(reference('apps')).default([]),
  faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
  sources: z.array(articleSource).default([]),
  draft: z.boolean().default(false),
});

const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: article.extend({ order: z.number().default(100) }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: article,
});

export const collections = { apps, categories, guides, blog };
