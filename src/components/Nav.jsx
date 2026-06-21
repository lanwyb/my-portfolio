export default function Nav() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/72 backdrop-blur-xl backdrop-saturate-150 border-b border-border/60">
      <div className="mx-auto flex max-w-6xl items-center justify-center gap-10 px-6 py-4 md:gap-14">
        {['Home', 'Work', 'About'].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            className="text-[12px] font-normal tracking-tight text-foreground/80 transition-colors duration-200 hover:text-foreground"
          >
            {item}
          </a>
        ))}
      </div>
    </nav>
  )
}
