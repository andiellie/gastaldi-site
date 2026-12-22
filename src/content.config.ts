import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Files live in src/content/case-studies/{es,en}/<slug>.md, so entry.id is "es/<slug>".
const caseStudies = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/case-studies' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    role: z.string(),
    year: z.number(),
    order: z.number().default(0),
    cover: z.string().optional(),
  }),
});

export const collections = { 'case-studies': caseStudies };
