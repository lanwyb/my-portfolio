import { motion } from 'motion/react'

const EASE = [0.16, 1, 0.3, 1]

const projects = [
  {
    title: 'Project One',
    description: 'A brief description of this project and what it accomplishes.',
    link: '#',
  },
  {
    title: 'Project Two',
    description: 'Another project showcasing different skills and technologies.',
    link: '#',
  },
  {
    title: 'Project Three',
    description: 'A third project demonstrating expertise in AI and systems.',
    link: '#',
  },
]

export default function Work() {
  return (
    <section
      id="work"
      className="bg-background px-6 py-32 md:px-12 md:py-48 lg:py-56"
    >
      <div className="mx-auto max-w-5xl">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mb-20 text-[11px] uppercase tracking-[0.22em] text-muted md:mb-28"
        >
          Selected Work
        </motion.h2>

        <div className="space-y-24 md:space-y-32">
          {projects.map((project, index) => (
            <motion.a
              key={index}
              href={project.link}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-120px' }}
              transition={{ duration: 0.9, delay: index * 0.06, ease: EASE }}
              className="group block"
            >
              <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-12">
                <h3 className="font-display text-3xl font-semibold tracking-[-0.03em] text-foreground transition-colors duration-300 md:text-5xl lg:text-6xl">
                  {project.title}
                </h3>
                <p className="max-w-md text-base leading-relaxed text-muted md:text-lg">
                  {project.description}
                </p>
              </div>
              <div className="mt-8 flex items-center gap-2 text-[12px] tracking-tight text-muted-foreground transition-colors duration-300 group-hover:text-foreground">
                <span>View project</span>
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
