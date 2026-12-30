import * as React from "react"
import Link from "next/link"

import type { Run } from "@/components/business-x/blog"

// Copy from the site keeps ">x<" where x.com drew its logo as a word. The
// showcase's made-up brand is a name, not a glyph, so the marker reads
// "Linnet". A newline in the copy is a line break.
export function XText({ children }: { children: string }) {
  return children
    .replaceAll(">x<", "Linnet")
    .split("\n")
    .map((line, at) => (
      <React.Fragment key={at}>
        {at > 0 && <br />}
        {line}
      </React.Fragment>
    ))
}

// Inline copy: text, bold, italic, superscript, code and links, nested. A
// link into the clone or to a heading on the page stays in the tab; one that
// leaves it opens a new tab.
export function Runs({ runs }: { runs: Run[] }) {
  return runs.map((run, index) => {
    if (typeof run === "string") return <XText key={index}>{run}</XText>
    if ("b" in run) {
      return (
        <strong key={index}>
          <Runs runs={run.b} />
        </strong>
      )
    }
    if ("i" in run) {
      return (
        <em key={index}>
          <Runs runs={run.i} />
        </em>
      )
    }
    if ("sup" in run) {
      return (
        <sup key={index}>
          <Runs runs={run.sup} />
        </sup>
      )
    }
    if ("code" in run) return <code key={index}>{run.code}</code>
    if (run.a.startsWith("/")) {
      return (
        <Link key={index} href={run.a}>
          <Runs runs={run.r} />
        </Link>
      )
    }
    if (run.a.startsWith("#")) {
      return (
        <a key={index} href={run.a}>
          <Runs runs={run.r} />
        </a>
      )
    }
    return (
      <a key={index} href={run.a} target="_blank" rel="noopener noreferrer">
        <Runs runs={run.r} />
      </a>
    )
  })
}
