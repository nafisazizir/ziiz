import { pageSchema } from "fumadocs-core/source/schema"
import { z } from "zod"

export const contentFrontmatterSchema = pageSchema.extend({
  description: z.string(),
  date: z.iso.date().optional(),
})

export const blogFrontmatterSchema = pageSchema.extend({
  description: z.string(),
  date: z.iso.date(),
  author: z.string().default("Nafis Azizi Riza"),
  // The filter the list page sorts a post under.
  category: z.string().default("Notes"),
})

// A theme's THEME.md is also an agent skill (SKILL.md once installed), so it
// carries the two fields a skill takes and nothing a skill loader rejects.
export const themeFrontmatterSchema = z.object({
  name: z.string().regex(/^ziiz-theme-[a-z]+$/),
  description: z.string(),
})
