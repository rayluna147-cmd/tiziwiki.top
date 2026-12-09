import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    permalink: z.string(),
    title: z.string(),
    seoTitle: z.string(),
    description: z.string(),
    category: z.enum([
      'recommendations',
      'routes',
      'ip',
      'clients',
      'protocols',
      'guides',
      'troubleshooting',
    ]),
    tags: z.array(z.string()).default([]),
    keywords: z.array(z.string()).default([]),
    publishedAt: z.string(),
    updatedAt: z.string(),
    directAnswer: z.string(),
    summary: z.string().optional(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    faqs: z
      .array(
        z.object({
          question: z.string(),
          answer: z.string(),
        })
      )
      .default([]),
    howToSteps: z
      .array(
        z.object({
          name: z.string(),
          text: z.string(),
        })
      )
      .optional(),
    references: z
      .array(
        z.object({
          title: z.string(),
          url: z.string().optional(),
          note: z.string().optional(),
        })
      )
      .default([]),
    relatedPermalinks: z.array(z.string()).default([]),
  }),
});

export const collections = { articles };
