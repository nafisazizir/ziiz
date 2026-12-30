/* The theme gallery's list. Each theme is a folder beside this file:
 * THEME.md (the instructions, published as @ziiz/theme-<id>), showcase.md
 * (the benchmark brief), runs.md (the benchmark log) and, when it has its
 * own palette, recipe.ts. This file holds what the site needs to show and
 * wear a theme: its palette, its typeface and where its showcase lives. */

import { DM_Sans, Public_Sans } from "next/font/google"

import { LIBRARY, paletteCss, SHIPPED, type LibraryEntry } from "@/lib/palettes"
import { SITE_SELECTORS } from "@/lib/site-palette"

// Variable files, so the type roles' 450 weight lands between the stops.
const dmSans = DM_Sans({ subsets: ["latin"] })
const publicSans = Public_Sans({ subsets: ["latin"] })

export interface ThemeEntry {
  id: string
  name: string
  /** What the theme is for, in a few words. */
  kind: string
  palette: LibraryEntry
  /** The sans face, and its family when it is not the site's own Inter. */
  sans: { name: string; family?: string }
  showcase: { name: string; href: string }
  art?: { name: string; href: string }
}

const graphite = LIBRARY.find((entry) => entry.id === "graphite")!

export const GALLERY: ThemeEntry[] = [
  {
    id: "ziiz",
    name: "ziiz",
    kind: "Docs and content sites",
    palette: SHIPPED,
    sans: { name: "Inter" },
    showcase: { name: "This site", href: "/colors" },
    art: { name: "Pattern art", href: "/playground/pattern-art" },
  },
  {
    id: "graphite",
    name: "Graphite",
    kind: "Chat and agent apps",
    palette: graphite,
    sans: { name: "DM Sans", family: dmSans.style.fontFamily },
    showcase: { name: "Claude", href: "/showcases/claude" },
  },
  {
    id: "hairline",
    name: "Hairline",
    kind: "Marketing and help sites",
    palette: SHIPPED,
    sans: { name: "Public Sans", family: publicSans.style.fontFamily },
    showcase: { name: "Marketing site", href: "/showcases/hairline" },
    art: { name: "X art", href: "/playground/x-art" },
  },
]

export function getTheme(id: string) {
  return GALLERY.find((theme) => theme.id === id)
}

/** A theme worn for a whole route: its palette and its sans on the root,
 *  after the head's worn-palette style with the same selectors, so it wins
 *  while the route is mounted and portalled menus and dialogs pick it up. */
export function themeCss(theme: ThemeEntry) {
  const font = theme.sans.family
    ? `\n\n${SITE_SELECTORS.light} {\n  --font-sans: ${theme.sans.family};\n}`
    : ""
  return paletteCss(theme.palette.palettes, SITE_SELECTORS) + font
}
