export default function Nav() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-6 flex justify-center gap-12">
      {['Home', 'Work', 'About'].map((item) => (
        <a
          key={item}
          href={`#${item.toLowerCase()}`}
          className="text-xs uppercase tracking-[0.2em] text-foreground/70 hover:text-foreground transition-colors duration-300"
        >
          {item}
        </a>
      ))}
    </nav>
  )
}
