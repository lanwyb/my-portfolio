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
    <section id="work" className="min-h-screen px-6 md:px-12 lg:px-20 py-32 md:py-40">
      <h2 className="text-xs uppercase tracking-[0.3em] text-foreground/50 mb-16 md:mb-24">
        Selected Work
      </h2>

      <div className="space-y-16 md:space-y-24">
        {projects.map((project, index) => (
          <a
            key={index}
            href={project.link}
            className="block group"
          >
            <div className="border-t border-border pt-6 md:pt-8">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 md:gap-8">
                <h3 className="font-display font-semibold text-2xl md:text-4xl lg:text-5xl tracking-[-0.02em] text-foreground group-hover:text-foreground/70 transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-sm md:text-base text-foreground/60 max-w-md leading-relaxed">
                  {project.description}
                </p>
              </div>
              <div className="mt-6 flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-foreground/40 group-hover:text-foreground/70 transition-colors duration-300">
                <span>View Project</span>
                <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}
