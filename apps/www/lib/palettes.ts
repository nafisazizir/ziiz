/* The palette library: every palette the palette lab offers, the stock one
 * and each theme's recipe (themes/<id>/recipe.ts), which the generator turns
 * into a full light and dark palette. How each recipe was arrived at is in
 * lib/color-ramp.md, "The library". */

import {
  currentPalette,
  hexToOklch,
  paletteTokens,
  uniformPalette,
  type Anchor,
  type Brand,
  type NeutralTint,
  type Palette,
  type Step,
  type Theme,
} from "@/lib/color-ramp"
import { seedPalette, seedTheme } from "@/lib/seed-palette"
import { graphite } from "@/themes/graphite/recipe"

export const THEMES: Theme[] = ["light", "dark"]

export type Endpoints = Record<Theme, { floor: string; ceiling: string }>

export interface Recipe {
  /** Floor is the page, ceiling the primary ink, per theme. */
  endpoints: Endpoints
  tint: Record<Theme, NeutralTint>
  anchors?: Record<string, Anchor>
  brand?: Brand
}

export interface LibraryEntry {
  id: string
  name: string
  palettes: Record<Theme, Palette>
}

const L = (hex: string, fallback: number) =>
  (hexToOklch(hex)?.L ?? fallback) * 100

export function recipePalettes(recipe: Recipe): Record<Theme, Palette> {
  const build = (theme: Theme) =>
    uniformPalette(
      theme,
      L(recipe.endpoints[theme].floor, theme === "light" ? 0.98 : 0.1),
      L(recipe.endpoints[theme].ceiling, theme === "light" ? 0.24 : 0.9),
      recipe.anchors,
      recipe.tint[theme],
      recipe.brand
    )
  return { light: build("light"), dark: build("dark") }
}

/** One colour in: its hue tints the grays, it becomes the brand's 700, and
 *  the named hues take its saturation. */
export function seedPalettes(
  hex: string,
  strength: number,
  endpoints?: Endpoints
): Record<Theme, Palette> | null {
  const seeded = seedTheme(hex, { strength, matchSaturation: true })
  if (!seeded) return null
  return {
    light: seedPalette("light", seeded, endpoints),
    dark: seedPalette("dark", seeded, endpoints),
  }
}

export const LIBRARY: LibraryEntry[] = [
  {
    id: "ziiz",
    name: "ziiz",
    palettes: { light: currentPalette("light"), dark: currentPalette("dark") },
  },
  { id: "graphite", name: "Graphite", palettes: recipePalettes(graphite) },
]

export const SHIPPED = LIBRARY[0]

/** A swatch's hex by token family and step, e.g. ("gray", 900). */
export function swatch(palette: Palette, family: string, step: Step) {
  const row = palette.rows.find((r) => r.token === `--ds-${family}-*`)
  return row?.swatches.find((s) => s?.step === step)?.hex
}

/** Tokens for a preview subtree. A palette with no brand gets the shipped
 *  aliases (color-ramp.md, "Where the brand goes"), so its on-states read
 *  ink the way stock components paint them. */
export function previewTokens(palette: Palette) {
  const tokens = paletteTokens(palette)
  if (tokens["--ds-brand-700"]) return tokens
  for (const step of [100, 200, 300, 400, 500, 600, 900, 1000]) {
    tokens[`--ds-brand-${step}`] = `var(--ds-gray-${step})`
    tokens[`--ds-brand-alpha-${step}`] = `var(--ds-gray-alpha-${step})`
  }
  tokens["--ds-brand-700"] = "var(--ds-gray-1000)"
  tokens["--ds-brand-800"] = "var(--ds-gray-950, var(--ds-gray-1000))"
  tokens["--ds-brand-alpha-700"] = "var(--ds-gray-alpha-700)"
  tokens["--ds-brand-alpha-800"] = "var(--ds-gray-alpha-800)"
  tokens["--ds-brand-on"] = "var(--ds-background-100)"
  return tokens
}

/** Both themes as one stylesheet, under the selectors given. */
export function paletteCss(
  palettes: Record<Theme, Palette>,
  selectors: Record<Theme, string> = { light: ":root", dark: ".dark" }
) {
  return THEMES.map((theme) => {
    const lines = Object.entries(paletteTokens(palettes[theme])).map(
      ([token, value]) => `  ${token}: ${value};`
    )
    return `${selectors[theme]} {\n${lines.join("\n")}\n}`
  }).join("\n\n")
}
