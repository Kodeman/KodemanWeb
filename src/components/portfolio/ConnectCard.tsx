interface ConnectCardProps {
  label: string
  handle: string
  url: string
}

export function ConnectCard({ label, handle, url }: ConnectCardProps) {
  return (
    <a
      href={url}
      target={url.startsWith('http') ? '_blank' : undefined}
      rel={url.startsWith('http') ? 'noopener noreferrer' : undefined}
      className="group block border border-portfolio-border rounded-sm p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-portfolio-border-hover hover:shadow-sm"
    >
      <span className="block font-mono text-[0.62rem] text-portfolio-text-subtle uppercase tracking-[0.15em] mb-2">
        {label}
      </span>
      <span className="block font-mono text-sm text-portfolio-accent group-hover:underline underline-offset-4">
        {handle}
      </span>
    </a>
  )
}
