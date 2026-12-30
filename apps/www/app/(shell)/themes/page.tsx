import type { Metadata } from "next"
import Link from "next/link"

import { GALLERY } from "@/themes"

import { PaletteStrip } from "./palette-strip"
import { ShowcasePreview } from "./showcase-preview"

export const metadata: Metadata = {
  title: "Themes",
  description:
    "Each theme is a direction an agent can follow: a palette, a typeface and the rules for its components and layout, with a showcase built from it.",
}

export default function ThemesPage() {
  return (
    <div className="flex flex-col gap-10 pt-4 pb-20 lg:gap-15 lg:pt-(--content-top)">
      <div className="flex flex-col gap-3">
        <h1 className="text-heading-48 text-gray-1000">Themes</h1>
        <p className="max-w-xl text-copy-16 text-balance text-gray-900">
          {`A theme is a direction an agent can follow: a palette, a typeface and the rules for components and layout. Each one has a showcase built from it, which doubles as the test of its instructions.`}
        </p>
      </div>
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        {GALLERY.map((theme) => (
          <Link
            key={theme.id}
            href={`/themes/${theme.id}`}
            className="group flex flex-col overflow-hidden rounded-xl border border-gray-alpha-400 transition-colors outline-none hover:border-gray-alpha-500 focus-visible:border-gray-600 focus-visible:ring-3 focus-visible:ring-gray-600/50"
          >
            <ShowcasePreview
              href={theme.showcase.href}
              title={`${theme.showcase.name}, built on ${theme.name}`}
            />
            <div className="flex flex-col gap-5 border-t border-gray-alpha-400 p-5">
              <div className="flex items-start justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <h2 className="text-heading-24 text-gray-1000">
                    {theme.name}
                  </h2>
                  <p className="text-copy-14 text-gray-900">
                    {theme.kind}. Showcase: {theme.showcase.name}.
                  </p>
                </div>
                <span
                  aria-hidden
                  className="text-heading-32 text-gray-1000"
                  style={{ fontFamily: theme.sans.family }}
                >
                  Aa
                </span>
              </div>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <PaletteStrip entry={theme.palette} />
                <div className="flex flex-col items-end gap-1">
                  <span className="text-label-13 text-gray-1000">
                    {theme.sans.name}
                  </span>
                  <code className="text-copy-13-mono text-gray-900">
                    @ziiz/theme-{theme.id}
                  </code>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
