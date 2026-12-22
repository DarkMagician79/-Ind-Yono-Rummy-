import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '@/lib/site';

export const GET: APIRoute = async () => {
  const guides = (await getCollection('guides', (g) => !g.data.draft)).sort((a, b) => a.data.order - b.data.order);
  const posts = await getCollection('blog');
  const apps = (await getCollection('apps', (a) => a.data.indexable)).sort((a, b) => a.data.name.localeCompare(b.data.name));
  const cats = await getCollection('categories');
  const u = (p: string) => new URL(p, SITE.url).toString();

  const body = `# ${SITE.name}

> ${SITE.description}

Facts on each app profile carry a source and a check date. Anything we could not confirm is labelled "Not verified". Online money games are prohibited in India under the Promotion and Regulation of Online Gaming Act, 2025; listing an app is not an endorsement. "Get the App" buttons are disclosed referral links (rel="sponsored").

## Guides

${guides.map((g) => `- [${g.data.title}](${u(`/guides/${g.id}/`)}): ${g.data.description}`).join('\n')}

## Updates

${posts.map((p) => `- [${p.data.title}](${u(`/blog/${p.id}/`)}): ${p.data.description}`).join('\n')}

## Directory

- [All apps A-Z](${u('/apps/')}): every app name seen on public "Yono" app lists, with verification status.
- [New Yono rummy apps](${u('/new-yono-games/')}): rummy, card and other apps added to the directory, newest first.
${cats.map((c) => `- [${c.data.name}](${u(`/categories/${c.id}/`)})`).join('\n')}

## App profiles

${apps.map((a) => `- [${a.data.name}](${u(`/${a.id}/`)})`).join('\n')}

## Policies

- [About and funding](${u('/about/')})
- [Editorial policy](${u('/editorial-policy/')})
- [Verification policy](${u('/verification-policy/')})
- [Disclaimer](${u('/disclaimer/')})
- [Responsible gaming and help](${u('/responsible-gaming/')})
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
