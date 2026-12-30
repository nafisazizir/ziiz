"use client"

import * as React from "react"

// The showcase itself, live, drawn at a 1280×800 desktop and scaled down to
// the card. It is a picture: it takes no pointer or focus, and the card
// around it is the link.
const WIDTH = 1280
const HEIGHT = 800

export function ShowcasePreview({
  href,
  title,
}: {
  href: string
  title: string
}) {
  const frame = React.useRef<HTMLDivElement>(null)
  const [scale, setScale] = React.useState(0)

  React.useEffect(() => {
    const node = frame.current
    if (!node) return
    const observer = new ResizeObserver(([entry]) =>
      setScale(entry.contentRect.width / WIDTH)
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={frame}
      className="relative aspect-16/10 w-full overflow-hidden bg-background-200"
    >
      {scale > 0 && (
        <iframe
          src={href}
          title={title}
          loading="lazy"
          tabIndex={-1}
          aria-hidden
          className="pointer-events-none absolute top-0 left-0 origin-top-left border-0"
          style={{ width: WIDTH, height: HEIGHT, scale }}
        />
      )}
    </div>
  )
}
