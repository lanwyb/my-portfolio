export default function About() {
  return (
    <section id="about" className="min-h-screen px-6 md:px-12 lg:px-20 py-32 md:py-40">
      <h2 className="text-xs uppercase tracking-[0.3em] text-foreground/50 mb-16 md:mb-24">
        About
      </h2>

      <div className="max-w-2xl">
        <p className="text-xl md:text-2xl lg:text-3xl leading-relaxed tracking-[-0.01em] text-foreground">
          I'm an AI Engineer focused on building practical applications
          with large language models and machine learning systems.
        </p>

        <p className="mt-8 md:mt-12 text-base md:text-lg leading-relaxed text-foreground/70">
          With a background in systems engineering and a deep interest in
          how AI can augment human capabilities, I work at the intersection
          of research and product. I believe the best AI tools are the ones
          that feel invisible — powerful technology that simply helps people
          do their best work.
        </p>

        <p className="mt-8 md:mt-12 text-base md:text-lg leading-relaxed text-foreground/70">
          Currently exploring new ways to make AI more accessible, reliable,
          and useful in everyday workflows.
        </p>
      </div>
    </section>
  )
}
