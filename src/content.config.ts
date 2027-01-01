import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const md = (dir: string) => glob({ pattern: '**/*.md', base: `./src/content/${dir}` });

export const collections = {
  blog: defineCollection({ loader: md('blog'), schema: z.object({
    title: z.string(), date: z.coerce.date(), summary: z.string(), draft: z.boolean().default(false) }) }),
  projects: defineCollection({ loader: md('projects'), schema: z.object({
    title: z.string(), summary: z.string(), order: z.number().default(99) }) }),
  links: defineCollection({ loader: md('links'), schema: z.object({
    title: z.string(), order: z.number().default(99),
    links: z.array(z.object({ name: z.string(), url: z.url(), note: z.string().optional() })) }) }),
  photos: defineCollection({ loader: md('photos'), schema: ({ image }) => z.object({
    image: image(), alt: z.string(), caption: z.string().optional(), date: z.coerce.date() }) }),
};
