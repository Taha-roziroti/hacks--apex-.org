import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/** Absolute path — avoids Windows dev/HMR losing the glob collection. */
const pagesContentBase = new URL('../content/pages/', import.meta.url);

const offerSchema = z.object({
  price: z.string(),
  priceCurrency: z.string(),
  description: z.string(),
});

const schemaField = z.union([z.string(), z.array(z.string())]);

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: pagesContentBase }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    slug: z.string(),
    schema: schemaField.optional(),
    offers: z.array(offerSchema).optional(),
    datePublished: z.string().optional(),
  }),
});

export const collections = { pages };