import type { Metadata } from "next"

import { ClaudeShell } from "@/components/claude-ai/shell"
import { getTheme, themeCss } from "@/themes"

export const metadata: Metadata = {
  title: { default: "Claude", template: "%s · Claude" },
  description:
    "The Graphite theme's showcase: a prototype of claude.ai built from stock ziiz components.",
}

const css = themeCss(getTheme("graphite")!)

export default function ClaudeLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <ClaudeShell>{children}</ClaudeShell>
    </>
  )
}
