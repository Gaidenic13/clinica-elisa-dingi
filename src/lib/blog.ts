// Lettura degli articoli: ordine, indirizzi, traduzioni, tempo di lettura.
import { getCollection, type CollectionEntry } from 'astro:content';
import { site } from '../data/site';
import { articlePath, other, type Lang } from '../i18n';

export type Article = CollectionEntry<'blog'>;

// L'ordine con cui gli articoli compaiono nell'elenco (dal più generale al più specifico).
export const ORDER = [
  'scegliere-psicologo-bologna',
  'psicologo-psicoterapeuta-psichiatra',
  'primo-colloquio',
  'psicoterapia-psicodinamica',
  'ansia',
  'attacchi-di-panico',
  'doc-pensieri-intrusivi',
  'terapia-di-coppia',
  'mediazione-familiare',
  'adolescenti-disagio',
];

const rank = (key: string) => {
  const index = ORDER.indexOf(key);
  return index === -1 ? ORDER.length : index;
};

/** L'indirizzo dell'articolo: il nome del file, senza la cartella della lingua. */
export const slugOf = (article: Article) => article.id.split('/').pop() as string;

export const urlOf = (article: Article) => articlePath(slugOf(article), article.data.lang);

export async function getArticles(lang: Lang): Promise<Article[]> {
  if (!site.blogPublished) return [];
  const all = await getCollection('blog', (entry) => entry.data.lang === lang);
  return all.sort((a, b) => rank(a.data.key) - rank(b.data.key));
}

/** La stessa pagina nell'altra lingua, se esiste. */
export async function getTranslation(article: Article): Promise<Article | undefined> {
  const others = await getArticles(other(article.data.lang));
  return others.find((entry) => entry.data.key === article.data.key);
}

export function readingMinutes(article: Article) {
  const words = (article.body ?? '').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

/** Il testo dell'articolo in Markdown semplice, per gli assistenti AI (file .md). */
export function toMarkdown(article: Article, labels: { summary: string; faq: string; sources: string; verified: string }) {
  const { data } = article;
  const date = data.date.toISOString().slice(0, 10);
  const lines = [
    `# ${data.title}`,
    '',
    `> ${data.description}`,
    '',
    `${site.name} · ${site.address.street}, ${site.address.postalCode} ${site.address.city} · ${labels.verified} ${date}`,
    `${site.url}${urlOf(article)}`,
    '',
    `## ${labels.summary}`,
    '',
    ...data.summary.map((item) => `- ${item}`),
    '',
    (article.body ?? '').trim(),
    '',
  ];
  if (data.faq.length) {
    lines.push(`## ${labels.faq}`, '');
    data.faq.forEach((item) => lines.push(`### ${item.q}`, '', item.a, ''));
  }
  if (data.sources.length) {
    lines.push(`## ${labels.sources}`, '');
    data.sources.forEach((source) =>
      lines.push(`- ${source.title}${source.publisher ? `, ${source.publisher}` : ''}: ${source.url}`)
    );
    lines.push('');
  }
  return lines.join('\n');
}
