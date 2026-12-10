import { SITE } from './site';

export type Crumb = { name: string; href: string };
const abs = (href: string) => new URL(href, SITE.url).toString();

export const orgLd = {
  '@type': 'Organization',
  '@id': `${SITE.url}/#org`,
  name: SITE.name,
  url: `${SITE.url}/`,
  logo: { '@type': 'ImageObject', '@id': `${SITE.url}/#logo`, url: abs('/logo.png'), contentUrl: abs('/logo.png'), width: 1254, height: 1254, caption: SITE.name },
  image: { '@id': `${SITE.url}/#logo` },
  description: SITE.description,
  email: SITE.contactEmail,
  sameAs: SITE.social.map((s) => s.url),
  contactPoint: { '@type': 'ContactPoint', contactType: 'editorial', email: SITE.contactEmail, url: abs('/contact/'), availableLanguage: ['en'] },
};

export const webPageLd = (p: { href: string; name: string; description: string; dateModified?: string }) => ({
  '@type': 'WebPage',
  '@id': `${abs(p.href)}#page`,
  url: abs(p.href),
  name: p.name,
  description: p.description,
  inLanguage: SITE.lang,
  isPartOf: { '@id': `${SITE.url}/#website` },
  about: { '@id': `${SITE.url}/#org` },
  primaryImageOfPage: { '@id': `${SITE.url}/#logo` },
  ...(p.dateModified ? { dateModified: p.dateModified } : {}),
});

export const websiteLd = {
  '@type': 'WebSite',
  '@id': `${SITE.url}/#website`,
  url: `${SITE.url}/`,
  name: SITE.name,
  inLanguage: SITE.lang,
  publisher: { '@id': `${SITE.url}/#org` },
  potentialAction: {
    '@type': 'SearchAction',
    target: { '@type': 'EntryPoint', urlTemplate: `${SITE.url}/apps/?q={search_term_string}` },
    'query-input': 'required name=search_term_string',
  },
};

export const breadcrumbLd = (crumbs: Crumb[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: abs(c.href) })),
});

export const faqLd = (faq: { q: string; a: string }[]) =>
  faq.length
    ? {
        '@type': 'FAQPage',
        mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      }
    : null;

export const articleLd = (a: { title: string; description: string; published: string; updated: string; href: string; author: string }) => ({
  '@type': 'Article',
  '@id': `${abs(a.href)}#article`,
  headline: a.title,
  description: a.description,
  datePublished: a.published,
  dateModified: a.updated,
  mainEntityOfPage: abs(a.href),
  inLanguage: SITE.lang,
  image: abs('/og-default.png'),
  author: { '@type': 'Organization', name: a.author, url: abs('/about/') },
  publisher: { '@id': `${SITE.url}/#org` },
});

/** Only verified properties are emitted. No ratings, offers or download URLs, by policy. */
export const appProfileLd = (app: {
  name: string; description: string; href: string; lastChecked: string;
  storeListings: { url: string; developer: string; packageName: string }[];
}) => ({
  '@type': 'WebPage',
  '@id': `${abs(app.href)}#page`,
  url: abs(app.href),
  name: `${app.name}: independent profile`,
  description: app.description,
  dateModified: app.lastChecked,
  inLanguage: SITE.lang,
  isPartOf: { '@id': `${SITE.url}/#website` },
  about: { '@type': 'Thing', name: app.name, description: app.description },
  ...(app.storeListings.length
    ? {
        mentions: app.storeListings.map((s) => ({
          '@type': 'SoftwareApplication',
          name: app.name,
          applicationCategory: 'GameApplication',
          operatingSystem: 'Android',
          url: s.url,
          identifier: s.packageName,
          author: { '@type': 'Organization', name: s.developer },
        })),
      }
    : {}),
});

export const graph = (...nodes: (object | null)[]) =>
  JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes.filter(Boolean) }).replace(/</g, '\\u003c');
