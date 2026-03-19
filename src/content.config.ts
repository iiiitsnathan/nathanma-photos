import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const works = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/collections' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      year: z.string(),
      format: z.enum([
        'silver-halide',
        'digital',
        'cyanotype',
        'experimental',
        'mixed',
      ]),
      description: z.string(),
      coverImage: image(),
      coverImageAlt: z.string(),
      sortOrder: z.number().default(0),
      featured: z.boolean().default(false),
      images: z.array(
        z.object({
          src: image(),
          alt: z.string(),
          caption: z.string().optional(),
          date: z.string().optional(),
          filmStock: z.string().optional(),
          camera: z.string().optional(),
          lens: z.string().optional(),
          printFormat: z.string().optional(),
          availableAsPrint: z.boolean().default(false),
        })
      ),
    }),
});

export const collections = { works };
