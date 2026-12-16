// Mappa del sito per i motori di ricerca: ogni pagina, con la sua versione
// nell'altra lingua (hreflang).
import type { APIRoute } from 'astro';
import { site } from '../data/site';
import { categories } from '../data/categories';
import { articlePath, categoryPath, routes, type Lang, type RouteKey } from '../i18n';
import { getArticles, slugOf } from '../lib/blog';

const abs = (p: string) => new URL(p, site.url).href;

interface Entry {
  it?: string;
  en?: string;
  lastmod?: string;
}

export const GET: APIRoute = async () => {
  const keys = (Object.keys(routes) as RouteKey[]).filter((key) => key !== 'blog' || site.blogPublished);
  const entries: Entry[] = keys.map((key) => ({ it: routes[key].it, en: routes[key].en }));

  const [it, en] = await Promise.all([getArticles('it'), getArticles('en')]);
  categories
    .filter((category) => it.some((article) => category.keys.includes(article.data.key)))
    .forEach((category) =>
      entries.push({ it: categoryPath(category.slug.it, 'it'), en: categoryPath(category.slug.en, 'en') })
    );

  it.forEach((article) => {
    const pair = en.find((other) => other.data.key === article.data.key);
    entries.push({
      it: articlePath(slugOf(article), 'it'),
      en: pair ? articlePath(slugOf(pair), 'en') : undefined,
      lastmod: article.data.date.toISOString().slice(0, 10),
    });
  });

  const urls = entries.flatMap((entry) =>
    (['it', 'en'] as Lang[])
      .filter((lang) => entry[lang])
      .map((lang) => {
        const links = (['it', 'en'] as Lang[])
          .filter((other) => entry[other])
          .map((other) => `    <xhtml:link rel="alternate" hreflang="${other}" href="${abs(entry[other] as string)}"/>`)
          .join('\n');
        const fallback = entry.it
          ? `\n    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(entry.it)}"/>`
          : '';
        const lastmod = entry.lastmod ? `\n    <lastmod>${entry.lastmod}</lastmod>` : '';
        return `  <url>\n    <loc>${abs(entry[lang] as string)}</loc>${lastmod}\n${links}${fallback}\n  </url>`;
      })
  );

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
