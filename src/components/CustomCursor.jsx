import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'

// ─── tweakables ───
const SIZE = 12 // dot diameter in px
const SPRING = { stiffness: 1800, damping: 90, mass: 0.4 } // tight follow with a sliver of lag
// ──────────────────

export default function CustomCursor() {
  // Only render on devices with a real pointer. Touch screens get the native
  // (absent) cursor and skip this entirely — checked once after mount so the
  // server-rendered output never includes the dot for non-pointer users.
  const [enabled, setEnabled] = useState(false)

  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, SPRING)
  const sy = useSpring(y, SPRING)

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    if (!mq.matches) return
    setEnabled(true)

    const move = (e) => {
      x.set(e.clientX)
      y.set(e.clientY)
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [x, y])

  if (!enabled) return null

  return (
    <motion.div
      aria-hidden
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: SIZE,
        height: SIZE,
        marginLeft: -SIZE / 2,
        marginTop: -SIZE / 2,
        borderRadius: '50%',
        // mix-blend-mode: difference turns the dot into the negative of
        // whatever's behind it — black on white, white on black, inverted
        // gray on gray. With background: white the dot reads as solid black
        // on the Apple white surface and stays visible if you ever flip
        // sections to dark backgrounds.
        backgroundColor: '#ffffff',
        mixBlendMode: 'difference',
        pointerEvents: 'none',
        zIndex: 9999,
        x: sx,
        y: sy,
        willChange: 'transform',
      }}
    />
  )
}
