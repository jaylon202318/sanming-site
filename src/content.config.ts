import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const base = {
  description: z.string(),
  date: z.coerce.date(),
  cover: z.string(),
  source: z.string(),
  order: z.number().optional(),
  tags: z.array(z.string()).optional(),
};

const attractions = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/attractions' }),
  schema: z.object({ ...base, category: z.string().default('景点'), title: z.string() }),
});

const food = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/food' }),
  schema: z.object({ ...base, category: z.string().default('美食'), title: z.string() }),
});

const culture = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/culture' }),
  schema: z.object({ ...base, category: z.string().default('文化'), title: z.string() }),
});

const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: z.object({ ...base, category: z.string().default('资讯'), title: z.string() }),
});

export const collections = { attractions, food, culture, news };
