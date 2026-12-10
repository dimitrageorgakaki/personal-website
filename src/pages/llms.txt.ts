import type { APIRoute } from 'astro';
import { site, url } from '../data/site';
import { getPosts } from '../data/posts';

// llms.txt: a Markdown map of the site for AI agents (https://llmstxt.org).
export const GET: APIRoute = async ({ site: origin }) => {
  const abs = (p: string) => (origin ? new URL(url(p), origin).href : url(p));
  const posts = await getPosts();
  const out = [
    `# ${site.name}`,
    '',
    `> ${site.description}`,
    '',
    '## Pages',
    `- [Home](${abs('/')}): introduction and current work`,
    `- [Biography](${abs('/biography/')}): career timeline: roles, awards, teaching and research`,
    `- [Projects](${abs('/projects/')}): selected projects`,
    '',
    '## Blog',
    ...posts.map((p) => `- [${p.data.title}](${abs(`/blog/${p.id}/`)}): ${p.data.summary}`),
    '',
    '## Elsewhere',
    ...site.profiles.map((p) => `- [${p.name}](${p.href}): ${p.blurb}`),
    '',
  ].join('\n');
  return new Response(out, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
