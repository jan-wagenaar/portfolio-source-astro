import { defineCollection, z } from "astro:content";
import { file } from "astro/loaders"; // Not available with legacy API

const skills = defineCollection({
  loader: file("src/data/skills.json"),
  schema: z.object({
    id: z.number().int(),
    name: z.string(),
    organizationURL: z.string().nullable().optional(),
    level: z.enum(["Elementary", "Intermediate", "Advanced"]),
    order: z.number().int(),
  }),
});

const experience = defineCollection({
  loader: file("src/data/experience.json"),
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
  loader: file("src/data/education.json"),
  schema: z.object({
    id: z.number().int(),
    name: z.string(),
    organizationName: z.string(),
    organizationURL: z.string().nullable().optional(),
    description: z.string(),
    date: z.string(),
  }),
});

export const collections = { skills, experience, education };
