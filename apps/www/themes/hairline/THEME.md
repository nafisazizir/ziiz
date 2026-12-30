---
name: ziiz-theme-hairline
description: The Hairline look for a ziiz site, a monochrome marketing and help site built on 1px line art and a strict eight-column grid. Use when building or reviewing a landing page, product pages, a blog, a help center or legal docs on Hairline.
---

Hairline is for the site in front of a product: landings, product pages,
customer stories, a blog, a help center and legal documents. Its geometry
was measured from x.com's business, money and help sites from 375px to
1512px. It sits on top of the `ziiz` skill and only adds what this look
decides.

## Direction

- **Monochrome.** Ink on paper in both modes. The only pictures are line
  drawings and product mocks built from real components.
- **Drawn.** Every illustration is 1px line art on a `gray-100` panel:
  strokes in `currentColor`, fills from surface tokens.
- **Gridded.** Everything snaps to an eight-column grid. Headlines take six
  columns, descriptions take columns five to seven.
- **Small body, big headline.** Headlines are large and tight; body copy is
  13px. The contrast between the two is the look.

## Foundations

- **Palette.** The stock ziiz ramp, no recipe. `@ziiz/theme-hairline`
  installs only this skill:

```bash
npx shadcn@latest add @ziiz/theme-hairline
```

- **No brand color.** Hues appear only in a product mock that needs one,
  such as a chart or a status.
- **Typeface.** Public Sans for `--font-sans` and Geist Mono for
  `--font-mono`. Public Sans stands in for X's Chirp, which is not free to
  use. Load the variable file so the roles' 450 weight lands:

```tsx title="app/layout.tsx"
import { Geist_Mono, Public_Sans } from "next/font/google"

const sans = Public_Sans({ subsets: ["latin"], variable: "--font-sans" })
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" })
```

- **Type roles in use.** `heading-48` for a page's one headline,
  `heading-32` for section titles, `copy-13` for body, `label-13` for
  section labels and links in the rail, `label-12` for metadata and
  footnotes. A hero description is `copy-16` on a phone and `copy-13`
  from 1024px.

## Components

- **Buttons** take `shape="rounded"`, mostly at `size="sm"`: `default`
  for the page's main action, `outline` or `secondary` beside it, `ghost`
  in the rail and the footer.
- **Navigation.** The rail is `Nav` with collapsible sections; a site
  switcher at its top moves between sibling sites (business, money, help),
  each with its own links. On a phone the rail becomes a sheet behind a
  56px header.
- **Tabs** use `variant="line"` for filters and step-by-step sections.
- **FAQ** is an `Accordion`. Lead forms use `Field`, `Input` and `Textarea`.
- **Product mocks** are real ziiz components (cards, avatars, charts,
  inputs) composed at a reduced zoom inside a panel, never screenshots.
- **One floating bar** of pill buttons on `material-menu` sits at the
  bottom of the main site. Sibling sites drop it.

## Layout

- **Frame.** A 1440px frame centred on the page, a 208px rail on the left,
  then the article capped at 1152px and centred in what is left, with 16px
  gutters. Below 1360px the article is simply the remaining width.
- **Sections** have 40px of padding above and below, 80px from 1024px, and
  56px between their blocks. A section may open with a `gray-alpha-400`
  hairline on top.
- **Section title.** One `heading-32` in two tones: the first line in
  `gray-1000`, the second in `gray-900`, with actions 16px under.
- **Section label.** A 4px square dot in `gray-700` beside a `label-13`
  label. Below 1024px it takes a hairline underneath.
- **Split rows.** A label or heading in the left four columns, the body in
  the right four. They stack below 1024px.
- **Hero.** The headline over six columns, then a `gray-100` panel holding
  a drawing at 5:3, 2:1 from 768px and 11:4 from 1024px, then the
  description in columns five to seven. Use a narrow drawing below 768px
  and a wide one above, sliced to fill the panel.
- **Docs and help articles** render in a `typeset` column with a list of
  the page's sections beside it that follows the scroll.
- The footer spans the whole article column under the last section.

## Mixing

- Hairline's drawings work as covers or section panels on a ziiz docs or
  blog page, since both draw 1px lines.
- An app behind the site can be Graphite. Keep the 13px body and the
  line-art panels out of the app.

## Don'ts

- Don't use photos, gradients or color illustrations. Draw it or mock it.
- Don't set body copy larger than 13px from 1024px up, outside articles.
- Don't break the eight-column grid with free widths.
- Don't add shadows. Panels are flat `gray-100`.
- Don't leave a button at the default shape.
