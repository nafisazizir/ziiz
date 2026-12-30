import { ziizShikiOptions } from "@nafisazizir/ziiz/shiki"
import {
  defineCollections,
  defineConfig,
  defineDocs,
} from "fumadocs-mdx/config"

import {
  blogFrontmatterSchema,
  contentFrontmatterSchema,
  themeFrontmatterSchema,
} from "./lib/content-schema"

// One pipeline for both collections: the same MDX options, highlighter and
// component map. The blog differs only in its schema (a required date) and
// in how the app sorts and lays it out.
//
// Both keep their processed markdown so /llms.txt, /llms-full.txt and
// /llms.mdx/<path> can serve every page as text for agents.
const postprocess = { includeProcessedMarkdown: true }

export const docs = defineDocs({
  dir: "content/docs",
  docs: {
    schema: contentFrontmatterSchema,
    postprocess,
  },
})

export const blog = defineDocs({
  dir: "content/blog",
  docs: {
    schema: blogFrontmatterSchema,
    postprocess,
  },
})

// Each theme's instructions, themes/<id>/THEME.md. The same file ships as
// the theme's agent skill, so its frontmatter is a skill's: name and
// description, no title.
export const themes = defineCollections({
  type: "doc",
  dir: "themes",
  files: ["*/THEME.md"],
  schema: themeFrontmatterSchema,
  postprocess,
})

export default defineConfig({
  mdxOptions: {
    rehypeCodeOptions: ziizShikiOptions,
  },
})
