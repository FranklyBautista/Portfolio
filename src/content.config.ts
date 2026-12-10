import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

/**
 * Case studies. One Markdown file per project and language:
 * src/content/projects/en/<slug>.md and src/content/projects/es/<slug>.md.
 */
const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    /** One line under the title on the home page card. */
    tagline: z.string(),
    /** Position on the home page (lower first). */
    order: z.number(),
    /** "featured" goes in Featured projects; "data" in the Data & Analytics section. */
    section: z.enum(["featured", "data"]).default("featured"),
    status: z.enum(["production", "live", "pilot"]).optional(),
    stack: z.array(z.string()),
    links: z
      .object({
        repo: z.url().optional(),
        demo: z.url().optional(),
        video: z.url().optional(),
      })
      .default({}),
  }),
});

export const collections = { projects };
