const socialLinks = [
  { label: 'GitHub', href: '#' },
  { label: 'LinkedIn', href: '#' },
  { label: 'Twitter', href: '#' },
  { label: 'Email', href: 'mailto:hello@example.com' },
]

export default function Footer() {
  return (
    <footer className="px-6 md:px-12 lg:px-20 py-12 md:py-16 border-t border-border">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
        <div className="flex flex-wrap gap-6 md:gap-8">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-xs uppercase tracking-[0.15em] text-foreground/50 hover:text-foreground transition-colors duration-300"
              target={link.href.startsWith('mailto') ? undefined : '_blank'}
              rel={link.href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
            >
              {link.label}
            </a>
          ))}
        </div>

        <p className="text-xs text-foreground/30">
          © {new Date().getFullYear()} Lan Wy Bui
        </p>
      </div>
    </footer>
  )
}
