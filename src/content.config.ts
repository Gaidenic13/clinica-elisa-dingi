// Articoli del blog: un file Markdown per lingua in src/content/blog/<lingua>/.
// Il nome del file è l'indirizzo dell'articolo; "key" collega le due lingue.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '{it,en}/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    lang: z.enum(['it', 'en']),
    key: z.string(),
    date: z.coerce.date(),
    keyword: z.string().optional(),
    summary: z.array(z.string()).min(1),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    sources: z
      .array(z.object({ title: z.string(), publisher: z.string().optional(), url: z.string().url() }))
      .default([]),
  }),
});

export const collections = { blog };
