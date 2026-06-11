import { FadeIn } from '@/components/shared/FadeIn'
import { SectionHead } from './SectionHead'

interface Pillar {
  number: string
  title: string
  text: string
}

export function ArgumentSection({ pillars }: { pillars: Pillar[] }) {
  return (
    <section id="argument" className="border-t border-journal-line-strong">
      <div className="max-w-[1100px] mx-auto px-6 py-20 md:py-28">
        <FadeIn>
          <SectionHead id="§01" title="The Argument" note="Three principles" />
          <p className="font-journal-sans text-journal-ink-soft max-w-[620px] text-base leading-relaxed mb-14">
            Everyone&apos;s talking about Artificial Intelligence. The thesis of this practice is that the
            value lives in the integration — and integration is a discipline with three clauses.
          </p>
        </FadeIn>

        <div className="grid md:grid-cols-3 gap-px bg-journal-line border border-journal-line">
          {pillars.map((pillar, i) => (
            <FadeIn key={pillar.number} delay={i * 120} className="bg-journal-bright">
              <div className="p-8 md:p-10 h-full">
                <span className="font-journal italic font-light text-4xl text-journal-rubric">
                  {pillar.number}
                </span>
                <h3 className="font-journal font-medium text-journal-ink text-xl md:text-2xl mt-5 mb-4">
                  {pillar.title}
                </h3>
                <p className="font-journal-sans text-journal-ink-soft text-[15px] leading-relaxed">
                  {pillar.text}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn>
          <blockquote className="font-journal italic text-journal-ink text-xl md:text-[26px] leading-snug border-l-2 border-journal-rubric pl-6 md:pl-8 mt-16 max-w-[760px]">
            &ldquo;The best integration is invisible. When it works, people don&apos;t notice the
            technology. They just notice that things work.&rdquo;
          </blockquote>
        </FadeIn>
      </div>
    </section>
  )
}
