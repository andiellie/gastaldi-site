import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Files live in src/content/case-studies/{es,en}/<slug>.md, so entry.id is "es/<slug>".
const caseStudies = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/case-studies' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),              // intro line under the title (also used on cards)
    client: z.string(),
    role: z.string(),
    duration: z.string(),
    scope: z.string().optional(),
    heroImage: z.string().optional(),   // big image right under the data strip
    flow: z.boolean().default(false),   // shows the animated buyer/seller flow diagram
    heroSlot: z.boolean().default(false), // reserve an empty box for it until the image exists
    tagline: z.string().optional(),    // frase corta bajo el título
    team: z.string().optional(),       // e.g. "Developers + CTO"
    liveUrl: z.string().url().optional(),   // shows a hover card on the client name when set
    tags: z.array(z.string()).default([]),   // chips on project cards
    order: z.number().default(0),
    cover: z.string().optional(),
    cover2: z.string().optional(),   // second image of the project: the home card swaps to it on hover
    hoverCard: z.boolean().default(false),  // hover card on the client name even when there is no liveUrl yet
    hidden: z.boolean().default(false),     // true = page exists but is not listed anywhere (home, index, related)
    figma: z.string().url().optional(),     // interactive prototype embed
  }),
});

export const collections = { 'case-studies': caseStudies };
