import { defineCollection, z } from "astro:content";
import { glob, file } from "astro/loaders"; // Not available with legacy API

const skills = defineCollection({
  loader: file("src/data/skills/skills.json"),
  schema: z.object({
    name: z.string(),
    skillLevel: z.enum(["Elementary", "Intermediate", "Advanced"]),
  }),
});

const experience = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/data/experience" }),
  // TODO:schema: /* ... */
});

const education = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/data/education" }),
  // TODO:schema: /* ... */
});

export const collections = { skills, experience, education };
