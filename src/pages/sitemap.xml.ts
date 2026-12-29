import type { APIRoute } from 'astro';
import { getCollection } from '../lib/content';
import { getAllAuthors } from '../lib/authors';
import { withBase } from '../lib/urls';

export const GET: APIRoute = ({ site }) => {
  const origin = site ?? new URL('https://merinprime.github.io');

  const urls: { loc: string; lastmod?: string }[] = [];
  const add = (route: string, lastmod?: string) => {
    urls.push({
      loc: new URL(withBase(route), origin).toString(),
      lastmod,
    });
  };

  for (const route of [
    '/',
    '/maps/',
    '/mods/',
    '/projects/',
    '/tech/',
    '/levels/',
    '/changelog/',
    '/authors/',
  ]) {
    add(route);
  }

  for (const collection of ['maps', 'mods', 'projects', 'tech', 'changelog'] as const) {
    for (const entry of getCollection(collection)) {
      const data = entry.data as { updated?: string; date?: string };
      add(`/${collection}/${entry.slug}/`, data.updated ?? data.date);
    }
  }

  for (const author of getAllAuthors()) {
    add(`/authors/${author.slug}/`);
  }

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    ({ loc, lastmod }) =>
      `  <url>\n    <loc>${loc}</loc>${lastmod ? `\n    <lastmod>${lastmod}</lastmod>` : ''}\n  </url>`,
  )
  .join('\n')}
</urlset>
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
