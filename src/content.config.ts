import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One Markdown file per disease per language: src/content/diseases/<lang>/<slug>.md
// Entry ids look like "hi/kidney-stone". Wording rule: "treatment available", never "cure"/"guarantee".
const diseases = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/diseases' }),
  schema: z.object({
    title: z.string(),            // page H1
    metaTitle: z.string(),
    description: z.string(),
    summary: z.string(),          // what it is
    symptoms: z.array(z.string()).min(1),
    approach: z.string(),         // how homoeopathic treatment is approached
    duration: z.string(),         // how long treatment usually takes
    diet: z.object({ do: z.array(z.string()), avoid: z.array(z.string()) }),
    urgent: z.array(z.string()),  // when to go to a hospital straight away
    faqs: z.array(z.object({ q: z.string(), a: z.string() })),
    reviewedByDoctor: z.boolean().default(false),
  }),
});

export const collections = { diseases };
