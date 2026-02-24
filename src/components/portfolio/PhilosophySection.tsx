import { PillarCard } from './PillarCard'

interface PhilosophySectionProps {
  pillars: Array<{
    number: string
    title: string
    text: string
  }>
}

export function PhilosophySection({ pillars }: PhilosophySectionProps) {
  return (
    <section id="philosophy" className="bg-portfolio-bg py-24 md:py-32 px-6">
      <div className="max-w-[900px] mx-auto">
        <span className="block font-mono text-[0.62rem] uppercase tracking-[0.15em] text-portfolio-accent mb-4">
          Philosophy
        </span>
        <h2 className="font-instrument text-[2.2rem] sm:text-[2.8rem] tracking-[-0.02em] text-portfolio-text leading-[1.2] mb-2">
          Everyone&apos;s talking about Artificial Intelligence.
        </h2>
        <p className="font-instrument text-[2.2rem] sm:text-[2.8rem] tracking-[-0.02em] italic text-portfolio-accent leading-[1.2] mb-12">
          I&apos;m focused on the integration.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((pillar) => (
            <PillarCard
              key={pillar.number}
              number={pillar.number}
              title={pillar.title}
              text={pillar.text}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
