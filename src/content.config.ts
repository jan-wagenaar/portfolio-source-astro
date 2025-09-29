import { defineCollection, z } from "astro:content";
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
    startedOn: z.string(),
    leftOn: z.string().nullable().optional(),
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
    date: z.string(),
  }),
});

const work = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/work" }),
  schema: z.object({
    slug: z.string(),
    name: z.string(),
    demoURL: z.string().optional(),
    createdAt: z.string().datetime(),
    updatedAt: z.string().datetime(),
  }),
});

const posts = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/posts" }),
  schema: ({ image }) =>
    z.object({
      slug: z.string(),
      title: z.string(),
      createdAt: z.string().datetime(),
      updatedAt: z.string().datetime(),
      SEO: z.object({
        metaTitle: z.string().max(60).optional(),
        metaDescription: z.string().max(160).optional(),
        keywords: z.string(),
      }),
      cover: image().optional(),
    }),
});

export const collections = { skills, experience, education, work, posts };
