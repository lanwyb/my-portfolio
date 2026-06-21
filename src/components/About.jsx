import { motion } from 'motion/react'

const EASE = [0.16, 1, 0.3, 1]

export default function About() {
  return (
    <section
      id="about"
      className="bg-background px-6 py-32 md:px-12 md:py-48 lg:py-56"
    >
      <div className="mx-auto max-w-3xl">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mb-16 text-[11px] uppercase tracking-[0.22em] text-muted md:mb-20"
        >
          About
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.9, ease: EASE }}
          className="font-display text-3xl font-light leading-tight tracking-[-0.02em] text-foreground md:text-4xl lg:text-5xl"
        >
          I'm an AI Engineer focused on building practical applications with
          large language models and machine learning systems.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
          className="mt-12 space-y-6 text-lg leading-relaxed text-muted md:mt-16 md:text-xl"
        >
          <p>
            With a background in systems engineering and a deep interest in how
            AI can augment human capabilities, I work at the intersection of
            research and product. I believe the best AI tools are the ones that
            feel invisible — powerful technology that simply helps people do
            their best work.
          </p>
          <p>
            Currently exploring new ways to make AI more accessible, reliable,
            and useful in everyday workflows.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
