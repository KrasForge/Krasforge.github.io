import { defineCollection, z } from 'astro:content';
import { docsLoader, i18nLoader } from '@astrojs/starlight/loaders';
import { docsSchema, i18nSchema } from '@astrojs/starlight/schema';

export const collections = {
  docs: defineCollection({ loader: docsLoader(), schema: docsSchema({ extend: z.object({
    published: z.coerce.date().optional(),
    // Hero extras for splash pages: the line above the title and an availability note.
    eyebrow: z.string().optional(),
    availability: z.string().optional()
  }) }) }),
  i18n: defineCollection({ loader: i18nLoader(), schema: i18nSchema() })
};
