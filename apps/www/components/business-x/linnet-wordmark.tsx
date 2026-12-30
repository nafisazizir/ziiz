// The footer's wordmark for the showcase's made-up brand, drawn the way
// x.com draws its own: the name in outline, a hairline at any size,
// spanning the column. Set in the page's sans so it follows the theme.
export function LinnetWordmark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1392 318"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <text
        x="0"
        y="300"
        textLength="1392"
        lengthAdjust="spacingAndGlyphs"
        fontSize="400"
        fontWeight="600"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        vectorEffect="non-scaling-stroke"
        className="font-sans"
      >
        LINNET
      </text>
    </svg>
  )
}
