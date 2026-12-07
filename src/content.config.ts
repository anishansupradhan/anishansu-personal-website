import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Astro 7 uses src/content.config.ts (the legacy src/content/config.ts path from CLAUDE.md is no longer supported).
// Slug = filename: posts/first-month-with-rust.md -> /blog/first-month-with-rust/
const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    tag: z.string(),
    summary: z.string(),
    readTime: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts };
