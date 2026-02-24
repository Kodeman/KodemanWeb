import { ConnectCard } from './ConnectCard'

interface ConnectSectionProps {
  links: Array<{
    label: string
    handle: string
    url: string
  }>
}

export function ConnectSection({ links }: ConnectSectionProps) {
  return (
    <section id="connect" className="bg-white py-24 md:py-32 px-6">
      <div className="max-w-[900px] mx-auto">
        <span className="block font-mono text-[0.62rem] uppercase tracking-[0.15em] text-portfolio-accent mb-4">
          Connect
        </span>
        <h2 className="font-instrument text-[2.5rem] tracking-[-0.02em] text-portfolio-text mb-4">
          Let&apos;s build something.
        </h2>
        <p className="font-sans text-portfolio-text-secondary max-w-2xl mb-12 leading-relaxed">
          Interested in AI integration, systems thinking, or just want to swap notes on
          what you&apos;re building &mdash; I&apos;m always up for the conversation.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {links.map((link) => (
            <ConnectCard
              key={link.label}
              label={link.label}
              handle={link.handle}
              url={link.url}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
