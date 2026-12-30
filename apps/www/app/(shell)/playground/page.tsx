import type { Metadata } from "next"

import { PaletteLibrary } from "./palette-library"

export const metadata: Metadata = {
  title: "Palette lab",
  description:
    "Seed a palette from one colour or pick a theme's, preview it on stock components, copy its tokens or wear it across this site.",
}

export default function PaletteLabPage() {
  return (
    <div className="flex flex-col gap-10 pt-4 pb-20 lg:gap-15 lg:pt-(--content-top)">
      <div className="flex flex-col gap-3">
        <h1 className="text-heading-48 text-gray-1000">Palette lab</h1>
        <p className="max-w-xl text-copy-16 text-balance text-gray-900">
          {`Seed a palette from one colour, or start from a theme's. See it on stock components, copy its tokens, or wear it across this site.`}
        </p>
      </div>
      <PaletteLibrary />
    </div>
  )
}
