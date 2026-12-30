---
name: ziiz-theme-graphite
description: The Graphite look for a ziiz app, a quiet gray and dense UI after claude.ai. Use when building or reviewing a chat, assistant or agent app on Graphite, or choosing its palette, typeface, component sizes or layout.
---

Graphite is for apps where a conversation or a list of work is the content:
chat, assistants, agent consoles. It was measured from claude.ai on
2026-11-20. It sits on top of the `ziiz` skill and only adds what this look
decides; every color, type role and material still comes from ziiz.

## Direction

- **Quiet.** Pure gray with no tint and no brand color. Color appears only
  where it means something: a status, a destructive action, a chart.
- **Dense.** Controls and menus run one size down. Rows are 28px under a
  32px trigger, and most buttons are `sm`.
- **Flat.** Two surfaces, `background-100` for the page and
  `background-200` for the sidebar and panels, split by `gray-alpha-400`
  hairlines. No shadows on anything that sits in the page.
- **Text first.** Replies read at full ink in `typeset`, not in the
  article gray a docs page uses.

## Foundations

Install the palette after `@ziiz/theme`:

```bash
npx shadcn@latest add @ziiz/theme-graphite
```

It writes the light and dark tokens into your Tailwind entry: a white page
and a `#191919` dark one, ink at `#191919` and `#EFEFEF`.

- **No brand.** `brand-*` aliases to gray, so every on-state (a selected
  row, a checked switch, the send button) is ink. A product logo may carry
  its own color; nothing else does.
- **Hues** are fitted to claude.ai's fills: each 700 is a fill, its 800 the
  fill's hover. Red is `#C83839` in both modes; white on it clears 5.1:1.
- **Typeface.** DM Sans for `--font-sans` and Geist Mono for
  `--font-mono`. DM Sans stands in for Anthropic's own sans, which is not
  free to use. Load the variable files so the roles' 450 weight lands:

```tsx title="app/layout.tsx"
import { DM_Sans, Geist_Mono } from "next/font/google"

const sans = DM_Sans({ subsets: ["latin"], variable: "--font-sans" })
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" })
```

- **Type roles in use.** `heading-32` for the home greeting and a library
  page's title, `heading-16` for the wordmark and dialog titles, `label-14`
  for rows and menu items, `label-12` and `label-13` for metadata and
  section labels. Long text is a reply in `typeset`. Nothing is bigger than
  `heading-32`.

## Components

- **Buttons.** `secondary` for actions on a page, `ghost` for toolbars,
  rows and icons. Icon buttons are `icon-sm` (32px) in bars and `icon-xs`
  (24px) inside sidebar rows. The solid `default` button is the one primary
  action on a screen, such as send, and it is solid only once it can act.
- **Menus.** `DropdownMenu`, `Select`, `Combobox` and `ContextMenu` take
  `size="sm"`. A choice such as a model or a project is a ghost button that
  opens a menu, not a bordered `Select` field.
- **Sidebar.** The ziiz `Sidebar` at 293px (`--sidebar-width: 18.3125rem`)
  on `background-200`. Nav rows with icons first, then collapsible groups
  (Pinned, Recents) of text-only rows, then an account button in the footer.
  Row actions are ghost `icon-xs` buttons that show on hover.
- **Composer.** `InputGroup variant="secondary"`: a filled field with no
  outline, a textarea and ghost controls inside, send at the end. On home it
  is two lines tall with project, model and permission choices under it.
  In a chat it is one line.
- **Messages.** `MessageScroller` holds the thread. The person's turns are
  a `Bubble`; replies are `Message` with the text in
  `<div className="typeset text-gray-1000">`.
- **Lists and cards.** Projects and artifacts are cards with `rounded-xl`,
  a `gray-alpha-400` border that darkens to `gray-alpha-500` on hover, and
  no fill change. Tables and `Item` rows for everything else.
- **Overlays.** Search is a `Command` dialog on Cmd K. Settings is a
  `Dialog` with vertical `Tabs` on Cmd comma.

## Layout

- The app is one screen tall (`h-svh`). The sidebar and the main pane each
  scroll on their own; the page never does.
- The top bar is 48px. While the sidebar is closed its toggle moves into
  the bar on the same pixels, 12px in and 8px down, so it never jumps.
- The sidebar opens and closes in one frame, with no slide.
- Columns, centred with 16px gutters: the home composer at 672px
  (`max-w-2xl`), a chat at 768px (`max-w-3xl`), library pages at 896px
  (`max-w-4xl`).

## Mixing

- A ziiz docs page fits beside a Graphite app for help or changelog
  screens, since both put on-states in ink.
- Hairline's line-art panels and 13px marketing copy do not belong inside
  the app. Keep them to a marketing site in front of it.
- Charts use the hue 700 fills, never a tinted gray.

## Don'ts

- Don't tint the grays or pick a brand color for buttons and links.
- Don't put shadows or a raised material on in-page cards.
- Don't leave menus at the default size beside `sm` controls.
- Don't outline the composer.
- Don't animate the sidebar.
