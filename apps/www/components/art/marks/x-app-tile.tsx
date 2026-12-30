import * as React from "react"

import type { ArtProps } from "../props"

// Ported from business.x.com: basics (sign-in mock).
export function XAppTile(props: ArtProps) {
  const id = React.useId()
  return (
    <svg fill="none" viewBox="0 0 33.3 33.3" aria-hidden="true" {...props}>
      <rect
        fill="currentColor"
        height="32.85"
        rx="8.775"
        width="32.85"
        x="0.225"
        y="0.225"
      />
      <rect
        height="32.85"
        rx="8.775"
        stroke={`url(#${id}-cp-R4qqav5tadpfivb)`}
        strokeWidth="0.45"
        width="32.85"
        x="0.225"
        y="0.225"
      />
      <path
        fillRule="evenodd"
        d="M7.2 26.212C7.2 15.122 15.122 7.2 26.212 7.2C26.212 18.291 18.291 26.212 7.2 26.212ZM10.791 23.783L22.938 11.636L21.776 10.474L9.629 22.621Z"
        fill="var(--ds-background-100)"
      />
      <defs>
        <linearGradient
          gradientUnits="userSpaceOnUse"
          id={`${id}-cp-R4qqav5tadpfivb`}
          x1="4.5"
          x2="29.25"
          y1="0"
          y2="34.65"
        >
          <stop stopColor="var(--ds-background-100)" stopOpacity="0.6" />
          <stop
            offset="0.460243"
            stopColor="var(--ds-background-100)"
            stopOpacity="0"
          />
          <stop
            offset="1"
            stopColor="var(--ds-background-100)"
            stopOpacity="0.6"
          />
        </linearGradient>
      </defs>
    </svg>
  )
}
