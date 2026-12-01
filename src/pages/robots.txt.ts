import type { APIRoute } from 'astro';
// AI crawlers are allowed: being cited accurately by AI answers is part of the GEO strategy (docs/seo-configuration.md).
export const GET: APIRoute = ({ site }) =>
  new Response(`User-agent: *\nContent-Signal: search=yes, ai-input=yes\nAllow: /\nDisallow: /404/\n\nSitemap: ${new URL('sitemap-index.xml', site)}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
