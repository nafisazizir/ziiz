import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Suspense } from "react"

import { themes } from "@/.source/server"
import { getMDXComponents } from "@/mdx-components"
import { DocsFrame, DocsPageSkeleton } from "@/lib/docs-page"
import { DocsTocProvider, DocsTocRail } from "@/components/docs-toc"
import { Button } from "@/components/ui/button"
import { GALLERY, getTheme } from "@/themes"

import { PaletteStrip } from "../palette-strip"

function getDoc(id: string) {
  return themes.find((doc) => doc.info.path === `${id}/THEME.md`)
}

export default function Page({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<DocsPageSkeleton />}>
      <ThemePage params={params} />
    </Suspense>
  )
}

// THEME.md as the site shows it: the same file an agent installs, under a
// header with what the gallery card shows and the links out.
async function ThemePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const theme = getTheme(id)
  const doc = getDoc(id)
  if (!theme || !doc) notFound()

  const Content = doc.body

  return (
    <DocsTocProvider toc={doc.toc}>
      <DocsFrame rail={<DocsTocRail />}>
        <h1>{theme.name}</h1>
        <p>{theme.kind}.</p>
        <div
          data-not-typeset
          className="mt-(--typeset-flow) flex flex-col gap-5 rounded-lg border border-gray-alpha-400 p-5"
        >
          <dl className="grid grid-cols-1 gap-5 sm:grid-cols-[auto_1fr] sm:gap-x-10">
            <dt className="text-label-13 text-gray-900">Palette</dt>
            <dd>
              <PaletteStrip entry={theme.palette} />
            </dd>
            <dt className="text-label-13 text-gray-900">Typeface</dt>
            <dd
              className="text-copy-16 text-gray-1000"
              style={{ fontFamily: theme.sans.family }}
            >
              {theme.sans.name}
            </dd>
            <dt className="text-label-13 text-gray-900">Install</dt>
            <dd>
              <code className="text-copy-13-mono text-gray-1000">
                npx shadcn@latest add @ziiz/theme-{theme.id}
              </code>
            </dd>
          </dl>
          <div className="flex flex-wrap gap-2">
            <Button
              size="sm"
              nativeButton={false}
              render={<Link href={theme.showcase.href} />}
            >
              Open showcase
            </Button>
            {theme.art && (
              <Button
                size="sm"
                variant="secondary"
                nativeButton={false}
                render={<Link href={theme.art.href} />}
              >
                {theme.art.name}
              </Button>
            )}
          </div>
        </div>
        <Content components={getMDXComponents()} />
      </DocsFrame>
    </DocsTocProvider>
  )
}

export function generateStaticParams() {
  return GALLERY.map((theme) => ({ id: theme.id }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>
}): Promise<Metadata> {
  const { id } = await params
  const theme = getTheme(id)
  if (!theme) return {}
  return { title: `${theme.name} theme`, description: `${theme.kind}.` }
}
