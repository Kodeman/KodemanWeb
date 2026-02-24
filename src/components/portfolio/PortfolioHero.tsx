interface PortfolioHeroProps {
  tagline: string
  heading: string
  subtext: string
}

export function PortfolioHero({ tagline, heading, subtext }: PortfolioHeroProps) {
  // Split heading into two lines at "and make them simple."
  const headingParts = heading.split(/(?=and make)/i)
  const line1 = headingParts[0]?.trim() || heading
  const line2 = headingParts[1]?.trim() || ''

  return (
    <section className="relative min-h-screen flex flex-col justify-center bg-portfolio-dark px-6">
      <div className="max-w-[900px] mx-auto w-full">
        <p
          className="font-mono text-[0.62rem] uppercase tracking-[0.15em] text-portfolio-accent mb-8 opacity-0 animate-hero-fade-in"
          style={{ animationDelay: '0ms' }}
        >
          {tagline}
        </p>
        <h1
          className="font-instrument text-[2.5rem] sm:text-[3.5rem] tracking-[-0.02em] leading-[1.15] text-portfolio-text-on-dark opacity-0 animate-hero-fade-in"
          style={{ animationDelay: '200ms' }}
        >
          {line1}
          {line2 && (
            <>
              <br />
              <span className="text-portfolio-text-dimmed">{line2}</span>
            </>
          )}
        </h1>
        <p
          className="font-sans text-[1.15rem] text-portfolio-text-dimmed max-w-xl mt-6 leading-relaxed opacity-0 animate-hero-fade-in"
          style={{ animationDelay: '400ms' }}
        >
          {subtext}
        </p>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-10 left-6 sm:left-auto sm:ml-0 flex flex-col items-center gap-3 opacity-0 animate-hero-fade-in"
        style={{ animationDelay: '800ms' }}
      >
        <div className="w-[1px] h-[40px] bg-portfolio-accent" />
        <span className="font-mono text-[0.6rem] uppercase tracking-[0.15em] text-portfolio-text-dimmed">
          Scroll to explore
        </span>
      </div>
    </section>
  )
}
