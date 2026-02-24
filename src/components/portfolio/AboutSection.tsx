import { RichText } from '@/components/shared/RichText'

interface AboutSectionProps {
  aboutText: any
}

export function AboutSection({ aboutText }: AboutSectionProps) {
  return (
    <section className="bg-white py-24 md:py-32 px-6">
      <div className="max-w-[900px] mx-auto">
        <div className="border-t border-portfolio-border pt-16">
          <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-8 md:gap-12">
            {/* Left label */}
            <div className="md:sticky md:top-24 self-start">
              <span className="font-mono text-[0.62rem] uppercase tracking-[0.15em] text-portfolio-accent">
                Background
              </span>
            </div>

            {/* Right content */}
            <div>
              {aboutText ? (
                <RichText content={aboutText} site="portfolio" />
              ) : (
                <div className="space-y-6 font-sans font-light text-[1.05rem] leading-[1.8] text-portfolio-text-secondary">
                  <p>
                    I work at the intersection of AI and real-world operations. At{' '}
                    <strong className="font-medium text-portfolio-text">Jydo</strong>, I build
                    AI agents that help service businesses automate their workflows
                    without losing the human touch. At{' '}
                    <strong className="font-medium text-portfolio-text">Blacktee</strong>, I
                    design creative systems and digital identity for brands. And at{' '}
                    <strong className="font-medium text-portfolio-text">Avidex</strong>, I
                    develop integration strategies for AV systems across enterprise
                    environments.
                  </p>
                  <p>
                    The thread that connects it all: I help organizations figure out
                    where technology fits and where it doesn&apos;t. I believe the best
                    integration is invisible, and I build with patience, clarity, and a
                    focus on what actually lasts.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
