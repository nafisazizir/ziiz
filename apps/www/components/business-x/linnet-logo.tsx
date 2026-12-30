// The Linnet mark, the showcase's made-up brand: a leaf-shaped wing with a
// slit along its spine. Drawn inline so it takes the current text colour
// and sits on the type baseline like a glyph would.
export function LinnetLogo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="currentColor"
      fillRule="evenodd"
      className={className}
    >
      <path d="M3 21C3 10.5 10.5 3 21 3C21 13.5 13.5 21 3 21ZM6.4 18.7L17.9 7.2L16.8 6.1L5.3 17.6Z" />
    </svg>
  )
}
