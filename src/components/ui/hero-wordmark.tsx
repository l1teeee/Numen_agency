'use client'

import { motion } from 'framer-motion'
import { useReducedMotion } from '@/lib/use-reduced-motion'

const EASE = [0.22, 1, 0.36, 1] as const
// Each letter is its own span, so the font's kerning is lost; these offsets close the N-u and u-m pairs.
const LETTERS = [
  { char: 'N', kerning: '0em' },
  { char: 'u', kerning: '-0.05em' },
  { char: 'm', kerning: '-0.05em' },
  { char: 'e', kerning: '0em' },
  { char: 'n', kerning: '0em' },
]

// Rendered inside the hero h1, so it only uses inline elements.
export function HeroWordmark() {
  const reducedMotion = useReducedMotion()

  return (
    <span className="flex items-start">
      <span role="img" aria-label="Numen" className="-ml-[0.05em] font-display text-[clamp(4rem,11vw,13rem)] leading-[0.85] tracking-[-0.08em]">
        {LETTERS.map(({ char, kerning }, index) => (
          <motion.span
            key={char}
            className="inline-block"
            style={{ marginLeft: kerning }}
            initial={reducedMotion ? false : { opacity: 0, y: '16%', filter: 'blur(16px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: reducedMotion ? 0 : 1.4, ease: EASE, delay: reducedMotion ? 0 : 0.3 + index * 0.09 }}
          >
            {char}
          </motion.span>
        ))}
      </span>
      <span aria-hidden="true" className="ml-2 mt-1.5 whitespace-nowrap text-[clamp(10px,0.75vw,13px)] font-medium leading-tight tabular-nums text-white/70 sm:ml-3 sm:mt-2.5 lg:mt-4">
        13.69° N
        <br />
        89.22° W
      </span>
    </span>
  )
}
