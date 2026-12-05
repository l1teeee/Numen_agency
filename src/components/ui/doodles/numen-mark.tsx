const BIOMORPHIC_N_PATH =
  'M24 96 C9 88 32 64 25 47 C13 18 42 12 52 34 C58 50 60 77 77 75 C91 73 68 38 82 23 C96 8 110 25 98 45 C85 67 110 93 89 100 C63 113 47 54 42 54 C32 55 53 92 36 99 Z'

/**
 * The Numen N in the biomorphic identity style. public/favicon-n.svg draws the
 * same path, so the navbar mark, the footer mark and the browser tab icon are
 * one drawing.
 */
export function NumenMark({ className }: { className?: string }) {
  return (
    <svg viewBox="16.7 15.6 88 88" className={className} fill="currentColor" aria-hidden="true" focusable="false">
      <path fillRule="evenodd" d={BIOMORPHIC_N_PATH} />
    </svg>
  )
}
