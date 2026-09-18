import { motion } from 'motion/react'
import ToggleDecrypt from './ToggleDecrypt'

// Apple's signature "expo-out" easing — long, soft tail. Used throughout the
// site for entrance animations so the motion feel is consistent.
const EASE = [0.16, 1, 0.3, 1]

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-background px-6 md:px-12"
    >
      <div className="mx-auto max-w-6xl text-center">
        {/* Eyebrow — tiny tracked uppercase, fades in first. */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="text-[11px] uppercase tracking-[0.22em] text-muted"
        >
          Portfolio · 2026
        </motion.p>

        {/* Name — the headline. Apple uses semibold, very tight tracking,
            comfortable line-height. clamp keeps it dramatic on desktop
            without overflowing on mobile. */}
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
          className="mt-6 font-display text-[clamp(3.25rem,11vw,10rem)] font-semibold leading-[0.95] tracking-[-0.045em] text-foreground md:mt-8"
        >
          Lan Wy Bui.
        </motion.h1>

        {/* Subtitle — large, muted, with the hover-toggle wrapped inline so
            "AI Solution" ↔ "Product" still swaps on hover. */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.25, ease: EASE }}
          className="mt-6 font-display text-[clamp(1.25rem,3.2vw,2.5rem)] font-normal leading-tight tracking-[-0.02em] text-muted md:mt-8"
        >
          <ToggleDecrypt
            className="text-foreground"
            encryptedClassName="text-muted-foreground"
            parentClassName="text-foreground"
          />
          {' '}Engineer.
        </motion.div>

        {/* Subdued scroll hint — barely there, fades in last. */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7, ease: EASE }}
          className="mt-16 text-[11px] uppercase tracking-[0.22em] text-muted-foreground md:mt-24"
        >
          Scroll
        </motion.p>
      </div>
    </section>
  )
}
