import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string().max(280),
      context: z.string().optional(),
      stack: z.array(z.string()).min(1),
      repoUrl: z.url().optional(),
      liveUrl: z.url().optional(),
      order: z.number().int(),
      cover: image().optional(),
      caseStudy: z.boolean().default(false),
      draft: z.boolean().default(false),
      date: z.coerce.date().optional(),
    }),
});

export const collections = { projects };
