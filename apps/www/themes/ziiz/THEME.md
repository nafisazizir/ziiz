---
name: ziiz-theme-ziiz
description: The stock ziiz look, a calm docs and content site with a sidebar, a 720px reading column and pattern-art covers. Use when building or reviewing documentation, a blog or a reference site on the stock ziiz theme.
---

The ziiz theme is the system as shipped, worn by the ziiz docs site
itself: foundation pages, component pages with live previews, and a blog.
It sits on top of the `ziiz` skill and only adds what this look decides.

## Direction

- **Readable.** Long text in one 720px column, set by `typeset`, at the
  article gray with headings in ink.
- **Calm.** A white page, no brand color, ink on-states. Color
  is for callouts, status and the content being documented.
- **Framed.** Live examples sit in a bordered stage with their source
  under them, so the thing shown and its code read as one object.
- **Wayfinding first.** A sidebar for the whole site on the left, the page's
  own sections on the right.

## Foundations

- **Palette.** The stock ramp in `@ziiz/theme`, no recipe.
  `@ziiz/theme-ziiz` installs only this skill:

```bash
npx shadcn@latest add @ziiz/theme-ziiz
```

- **No brand.** `brand-*` falls back to gray, so on-states are ink.
- **Typeface.** Inter (variable, upright and italic) for `--font-sans`,
  Geist Mono for `--font-mono`.

```tsx title="app/layout.tsx"
import { Geist_Mono, Inter } from "next/font/google"

const sans = Inter({ subsets: ["latin"], variable: "--font-sans" })
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" })
```

- **Type roles in use.** `heading-48` for a standalone page's title, the
  `typeset` scale for everything inside an article, `label-13` in the
  table of contents, `copy-13-mono` in code. The sidebar takes `Nav`'s own
  roles.

## Components

- **Sidebar.** Grouped links built on `Nav`, one list rendered twice: a
  240px sticky column from 1024px and a menu behind the 56px mobile header
  below it. A nested page keeps its parent's link current unless a longer
  link claims it.
- **Table of contents.** A rail on the right that follows the scroll and
  drops away below 1024px.
- **Examples.** A stage with `rounded-lg`, a `gray-alpha-400` border and a
  `background-100` fill, at least 288px tall with 40px of padding, then the
  source on `background-200` under a hairline, collapsed to three lines.
- **Code.** Highlighted with the ziiz Shiki theme; install commands in
  `Tabs` (Command, Manual) with a copy button.
- **Callouts and steps** for notes and setup sequences inside prose.

## Layout

- The article sits between the sidebar and the rail and stays centred:
  784px wide with 32px of padding from 1024px, a 720px measure.
- The first row of the sidebar, the title and the rail's first link all
  start on one line, 40px from the top.
- A blog post opens with a hero: the title over six of eight columns, a
  pattern-art cover in a `gray-100` panel, then the description in columns
  five to seven. The list page filters posts by category.

## Mixing

- The blog hero and covers use the same eight-column hero and 1px line art
  as Hairline, so a ziiz docs site and a Hairline marketing site can sit
  side by side.
- A Graphite app can link into ziiz docs; both use ink on-states.

## Don'ts

- Don't widen the reading column past 720px for prose.
- Don't put an example on the page without its stage.
- Don't add a brand color to links; links are ink and underlined.
- Don't draw a cover by hand when a pattern fits. Patterns are placed by
  `PatternStage`, never positioned inside their frame.
