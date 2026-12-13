import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
    description: z.string(),
    date: z.coerce.date(),
    category: z.string(),
    tags: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    coverImage: z.string().optional(),
    readingTime: z.string().default('10 分钟阅读'),
    wordCount: z.number().optional(),
    originalAuthor: z.string().optional(),
    sourceUrl: z.string().optional(),
  }),
});

export const collections = { posts };
