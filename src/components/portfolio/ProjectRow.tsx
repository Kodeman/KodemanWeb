import { cn } from '@/lib/utils'

interface ProjectRowProps {
  title: string
  statusLabel: string
  shortDescription: string
  tags: string[]
}

const statusConfig: Record<string, { color: string; label: string }> = {
  active: { color: 'bg-portfolio-status-active', label: 'Active Build' },
  growing: { color: 'bg-portfolio-status-growing', label: 'Growing' },
  complete: { color: 'bg-portfolio-status-active', label: 'Complete' },
}

export function ProjectRow({ title, statusLabel, shortDescription, tags }: ProjectRowProps) {
  const status = statusConfig[statusLabel] || statusConfig.active

  return (
    <div className="group flex flex-col sm:flex-row sm:items-start justify-between gap-4 py-6 border-b border-portfolio-border transition-all duration-300 hover:pl-2">
      {/* Left side */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-3 mb-1">
          <h3 className="font-instrument text-[1.3rem] tracking-[-0.01em] text-portfolio-text">
            {title}
          </h3>
          <span className="inline-flex items-center gap-1.5 shrink-0">
            <span className={cn('w-2 h-2 rounded-full inline-block', status.color)} />
            <span className="font-mono text-[0.62rem] uppercase text-portfolio-text-subtle">
              {status.label}
            </span>
          </span>
        </div>
        <p className="font-sans font-light text-sm text-portfolio-text-secondary leading-relaxed">
          {shortDescription}
        </p>
      </div>

      {/* Right side — tags */}
      <div className="flex flex-wrap gap-2 sm:shrink-0 sm:ml-4">
        {tags.map((tag) => (
          <span
            key={tag}
            className="font-mono text-[0.62rem] text-portfolio-text-subtle border border-portfolio-border rounded-full px-3 py-1"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  )
}
