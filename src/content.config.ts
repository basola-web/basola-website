import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const news = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/news" }),
  schema: z.object({
    title: z.string(),
    date: z.string(), // ISO
    lang: z.enum(["de", "en", "es", "fr"]).default("de"),
    summary: z.string().max(280),
    tags: z.array(z.string()).default([]),
    heroImage: z.string().optional(), // /assets/...
    externalUrl: z.string().url().optional(), // optionaler „Mehr erfahren“-Link
    milestone: z.boolean().default(false),
    partner: z.string().optional(),
    featured: z.boolean().default(false),
    draft: z.boolean().optional().default(false),
  }),
});

export const collections = { news };
