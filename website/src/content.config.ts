import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Guides for small-business owners, published under /guias/. The file name is
 * the URL slug, so it is written in the readers' language.
 */
const guides = defineCollection({
  loader: glob({ pattern: '*.{md,mdx}', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    /** Meta description and the line shown under the title in lists. */
    description: z.string(),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
  }),
});

export const collections = { guides };
