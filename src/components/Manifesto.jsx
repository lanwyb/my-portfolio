import { useRef } from 'react'
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'motion/react'

/* ─────────────────────────── TWEAKABLES ───────────────────────────
 * All knobs live here. Adjust without digging into render code.
 * ─────────────────────────────────────────────────────────────── */

// Gradient endpoints. LIT is the fully-revealed color; DIM is the entering /
// unrevealed color. Light theme: dim text is a faint gray that almost dissolves
// into the white background, fully-revealed text is near-black for max contrast.
const LIT = '#0a0a0a' // tweak: #000000 pure black, #171717 softer, #404040 mid-gray
const DIM = '#d4d4d4' // tweak: #e5e5e5 fainter, #b8b8b8 stronger, #f0f0f0 near-invisible

// Diagonal direction. 135deg = top-left → bottom-right. Try 120deg for a
// flatter sweep, 150deg for a steeper one.
const GRADIENT_ANGLE = '135deg'

// Where the white→gray transition sits inside the 0–100% gradient. The band
// between STOP_WHITE_END and STOP_GRAY_START is the soft edge — make it wider
// for a gentler fade, narrower for a sharper edge.
const STOP_WHITE_END = '40%'
const STOP_GRAY_START = '60%'

// background-size > 100% gives us room to slide the gradient across the text.
// Bigger = longer travel distance for the sweep, but also longer transition
// edge per scroll unit. 250% matches the spec.
const BG_SIZE = '250% 250%'

// useScroll offset. Span the section's full pass through the viewport so the
// sweep stays bound to scroll position the entire time (and reverses cleanly
// when scrolling back up — no early clamp at 1).
//   "start end"  → progress 0 when section's start (top) hits viewport's end (bottom) — entering from below
//   "end start"  → progress 1 when section's end (bottom) hits viewport's start (top) — leaving past the top
// To finish the sweep earlier (e.g. by section-center), shorten the second
// stop, e.g. ['start end', 'center center'].
const SCROLL_OFFSET = ['start end', 'end start']

// Spring smoothing on the scroll progress. Trackpad/mouse-wheel scroll comes
// in discrete jumps; piping scrollYProgress through useSpring smooths those
// out so the gradient sweep glides instead of stepping. Lower stiffness =
// laggier-but-silkier follow; higher damping = less overshoot.
const SPRING = { stiffness: 80, damping: 24, restDelta: 0.001 }

/* ───────────────────────── CONTENT ─────────────────────────────── */

// One flowing paragraph. The three emphasized phrases stay anchored as
// font-medium spans inside the same paragraph — background-clip:text on the
// parent clips the gradient to ALL nested glyphs, so the spans inherit the
// sweep automatically (color stays transparent throughout).
const CONTENT = (
  <>
    I'm an <span className="font-medium">AI Engineer and Builder</span> who
    loves bringing ideas to life with technology. As a{' '}
    <span className="font-medium">Hackathon Enthusiast</span>, I enjoy
    fast-paced problem-solving, creative teamwork, and building things that
    actually work. With a <span className="font-medium">Product Thinker</span>{' '}
    mindset, I care about creating solutions that are not only innovative but
    also useful for real people.
  </>
)

/* ─────────────────────────────────────────────────────────────── */

export default function Manifesto() {
  const ref = useRef(null)
  const prefersReducedMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: SCROLL_OFFSET,
  })

  // Smooth the raw scroll progress through a spring so the gradient glides
  // instead of jumping with each wheel/trackpad tick. Scrolling up reverses
  // smoothly because the spring just chases the new (lower) target value.
  const smooth = useSpring(scrollYProgress, SPRING)

  // Map smoothed progress 0→1 to backgroundPosition "100% 100%" → "0% 0%".
  //   At "100% 100%": bottom-right of the oversized gradient aligns with the
  //   text — that region is the DIM end of the 135° gradient, so text reads
  //   as a ghosted light-gray on the white background.
  //   At "0% 0%":     top-left of the gradient aligns — that region is LIT
  //   (near-black), so text reads crisp dark on white.
  // The result: dark text sweeps in diagonally from the top-left corner of
  // the block as the section passes through the viewport. Reverses fluidly
  // on scroll-up because scrollYProgress (and the spring chasing it) tracks
  // scroll position both directions.
  const backgroundPositionX = useTransform(smooth, [0, 1], ['100%', '0%'])
  const backgroundPositionY = useTransform(smooth, [0, 1], ['100%', '0%'])

  // Build the gradient once. Static parts go in a plain object; the animated
  // backgroundPosition is the only MotionValue.
  const gradientImage = `linear-gradient(${GRADIENT_ANGLE}, ${LIT} 0%, ${LIT} ${STOP_WHITE_END}, ${DIM} ${STOP_GRAY_START}, ${DIM} 100%)`

  return (
    <section
      id="manifesto"
      ref={ref}
      className="relative bg-white"
    >
      {/* Normal flow, no sticky/pin. Generous vertical padding gives the
          section enough scroll-room for the sweep to play out smoothly. */}
      <div className="mx-auto max-w-4xl px-6 py-40 md:px-12 md:py-56 lg:py-72">
        {prefersReducedMotion ? (
          <p className="text-3xl font-light leading-snug tracking-tight text-black md:text-4xl lg:text-5xl">
            {CONTENT}
          </p>
        ) : (
          <motion.p
            // Static gradient styles + the animated backgroundPosition.
            // backgroundPosition is GPU-cheap (no layout, just a paint),
            // so this is performant even on long text.
            style={{
              backgroundImage: gradientImage,
              backgroundSize: BG_SIZE,
              backgroundPositionX,
              backgroundPositionY,
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent',
              // Hint the compositor that this element will animate, so the
              // browser promotes it to its own layer.
              willChange: 'background-position',
            }}
            className="text-3xl font-light leading-snug tracking-tight md:text-4xl lg:text-5xl"
          >
            {CONTENT}
          </motion.p>
        )}
      </div>
    </section>
  )
}
