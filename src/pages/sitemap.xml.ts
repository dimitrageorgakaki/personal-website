import type { APIRoute } from 'astro';
import { url } from '../data/site';
import { getPosts, getTags, tagSlug } from '../data/posts';

export const GET: APIRoute = async ({ site }) => {
  if (!site) return new Response('SITE is not set; no sitemap on local builds.\n', { status: 404 });
  const posts = await getPosts();
  const abs = (p: string) => new URL(url(p), site).href;
  const entries = [
    { loc: abs('/') },
    { loc: abs('/biography/') },
    { loc: abs('/projects/') },
    { loc: abs('/blog/') },
    ...getTags(posts).map((t) => ({ loc: abs(`/blog/tags/${tagSlug(t.tag)}/`) })),
    ...posts.map((p) => ({ loc: abs(`/blog/${p.id}/`), lastmod: (p.data.updated ?? p.data.date).toISOString().slice(0, 10) })),
  ];
  const body = entries
    .map((e) => `  <url><loc>${e.loc}</loc>${'lastmod' in e ? `<lastmod>${e.lastmod}</lastmod>` : ''}</url>`)
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
