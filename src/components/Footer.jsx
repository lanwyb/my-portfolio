const socialLinks = [
  { label: 'GitHub', href: '#' },
  { label: 'LinkedIn', href: '#' },
  { label: 'Twitter', href: '#' },
  { label: 'Email', href: 'mailto:hello@example.com' },
]

export default function Footer() {
  return (
    <footer className="bg-background px-6 py-16 md:px-12 md:py-20">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 md:flex-row md:justify-between md:gap-8">
        <div className="flex flex-wrap items-center justify-center gap-6 md:gap-8">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-[12px] tracking-tight text-muted transition-colors duration-200 hover:text-foreground"
              target={link.href.startsWith('mailto') ? undefined : '_blank'}
              rel={link.href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
            >
              {link.label}
            </a>
          ))}
        </div>

        <p className="text-[12px] text-muted-foreground">
          © {new Date().getFullYear()} Lan Wy Bui
        </p>
      </div>
    </footer>
  )
}
