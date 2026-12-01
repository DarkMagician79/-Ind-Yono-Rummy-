import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '@/lib/site';
const esc = (s: string) => s.replace(/[<>&'"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' })[c]!);
export const GET: APIRoute = async () => {
  const items = [
    ...(await getCollection('blog', (e) => !e.data.draft)).map((e) => ({ ...e.data, href: `/blog/${e.id}/` })),
    ...(await getCollection('guides', (e) => !e.data.draft)).map((e) => ({ ...e.data, href: `/guides/${e.id}/` })),
  ].sort((a, b) => b.updated.localeCompare(a.updated));
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${esc(SITE.name)}</title><link>${SITE.url}/</link><description>${esc(SITE.tagline)}</description><language>en-in</language>${items
    .map((i) => `<item><title>${esc(i.title)}</title><link>${SITE.url}${i.href}</link><guid>${SITE.url}${i.href}</guid><pubDate>${new Date(i.published + 'T00:00:00Z').toUTCString()}</pubDate><description>${esc(i.description)}</description></item>`)
    .join('')}</channel></rss>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
