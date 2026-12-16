// Versione in Markdown semplice di ogni articolo (/blog/<indirizzo>.md): è il
// formato che gli assistenti AI leggono meglio. Elencata in /llms.txt.
import type { APIRoute } from 'astro';
import { site } from '../../../data/site';
import { getContent } from '../../../i18n/content';
import { getArticles, slugOf, toMarkdown, type Article } from '../../../lib/blog';

export async function getStaticPaths() {
  if (!site.blogPublished) return [];
  const articles = await getArticles('en');
  return articles.map((article) => ({ params: { slug: slugOf(article) }, props: { article } }));
}

export const GET: APIRoute = ({ props }) => {
  const { t } = getContent('en');
  const body = toMarkdown(props.article as Article, {
    summary: t.blog.summaryTitle,
    faq: t.blog.faqTitle,
    sources: t.blog.sourcesTitle,
    verified: t.blog.verified,
  });
  return new Response(body, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
};
