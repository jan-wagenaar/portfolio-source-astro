import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob, file } from "astro/loaders";

const skills = defineCollection({
  loader: file("src/content/skills.json"),
  schema: z.object({
    id: z.number().int(),
    name: z.string(),
    organizationURL: z.string().nullable().optional(),
    level: z.enum(["Elementary", "Intermediate", "Advanced"]),
    order: z.number().int(),
  }),
});

const experience = defineCollection({
  loader: file("src/content/experience.json"),
  schema: z.object({
    id: z.number().int(),
    jobTitle: z.string(),
    organizationName: z.string(),
    organizationURL: z.string().nullable().optional(),
    startedOn: z.coerce.date(),
    leftOn: z.coerce.date().nullable().optional(),
    description: z.string(),
  }),
});

const education = defineCollection({
  loader: file("src/content/education.json"),
  schema: z.object({
    id: z.number().int(),
    name: z.string(),
    organizationName: z.string(),
    organizationURL: z.string().nullable().optional(),
    description: z.string(),
    date: z.coerce.date(),
  }),
});

const work = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/work" }),
  schema: ({ image }) =>
    z.object({
      slug: z.string(),
      name: z.string(),
      type: z.enum(["low-code", "web-development"]),
      demoURL: z.string().optional(),
      featuredImage: image().optional().nullable(),
      workphotos: z.array(image()).optional(),
      createdAt: z.coerce.date(),
      updatedAt: z.coerce.date(),
    }),
});

const posts = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/posts" }),
  schema: ({ image }) =>
    z.object({
      slug: z.string(),
      title: z.string(),
      cover: image().optional().nullable(),
      SEO: z.object({
        metaTitle: z.string().max(60).optional(),
        metaDescription: z.string().max(160).optional(),
        keywords: z.string(),
      }),
      createdAt: z.coerce.date(),
      updatedAt: z.coerce.date(),
      draft: z.boolean().optional(),
    }),
});

export const collections = { skills, experience, education, work, posts };
