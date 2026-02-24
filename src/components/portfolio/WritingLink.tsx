interface WritingLinkProps {
  source: string
  title: string
  excerpt: string
  href: string
}

export function WritingLink({ source, title, excerpt, href }: WritingLinkProps) {
  return (
    <a
      href={href}
      className="group flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6 py-4 border-b border-portfolio-border transition-all duration-300 hover:translate-x-1 hover:border-portfolio-accent"
    >
      <span className="font-mono text-[0.62rem] text-portfolio-accent uppercase tracking-[0.15em] w-[120px] shrink-0">
        {source}
      </span>
      <div className="flex-1 min-w-0">
        <span className="font-instrument text-[1.2rem] text-portfolio-text group-hover:text-portfolio-accent transition-colors duration-300">
          {title}
        </span>
        {excerpt && (
          <p className="font-sans text-sm text-portfolio-text-muted mt-1 leading-relaxed">
            {excerpt}
          </p>
        )}
      </div>
    </a>
  )
}
