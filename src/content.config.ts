import { defineCollection, z } from "astro:content";

const works = defineCollection({
  schema: z.object({
    title: z.string(),
    category: z.enum(["tableware", "art"]),
    year: z.number(),
    technique: z.string(),
    material: z.string(),
    dimensions: z.string(),
    images: z.array(z.string()).default([]),
    order: z.number().default(0),
  }),
});

export const collections = { works };
