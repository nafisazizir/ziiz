import type { Theme } from "@/lib/color-ramp"
import { swatch, THEMES, type LibraryEntry } from "@/lib/palettes"

// A palette at a glance, one row per mode: the page, the panel and the ink,
// then each hue's 700, the step a fill uses.
const STEPS = [
  ["background", 100],
  ["background", 200],
  ["gray", 1000],
  ["blue", 700],
  ["red", 700],
  ["amber", 700],
  ["green", 700],
  ["teal", 700],
  ["purple", 700],
  ["pink", 700],
] as const

const LABEL: Record<Theme, string> = { light: "Light", dark: "Dark" }

export function PaletteStrip({ entry }: { entry: LibraryEntry }) {
  return (
    <div className="flex flex-col gap-1.5">
      {THEMES.map((theme) => (
        <div key={theme} className="flex items-center gap-3">
          <span className="w-8 text-label-12 text-gray-900">
            {LABEL[theme]}
          </span>
          <span className="flex gap-1">
            {STEPS.map(([family, step]) => (
              <span
                key={`${family}-${step}`}
                title={`${family}-${step}`}
                className="size-4 rounded-xs"
                style={{
                  backgroundColor: swatch(entry.palettes[theme], family, step),
                  boxShadow: "inset 0 0 0 1px var(--ds-gray-alpha-400)",
                }}
              />
            ))}
          </span>
        </div>
      ))}
    </div>
  )
}
