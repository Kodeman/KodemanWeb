import { FadeIn } from '@/components/shared/FadeIn'
import { SectionHead } from './SectionHead'

const engagements = [
  {
    id: 'E.01',
    kind: 'ASSESS',
    title: 'AI Adoption Audit',
    text: 'Two weeks inside your actual workflows. Where AI fits, where it doesn’t, and the integration gaps no vendor will show you. You get a numbered findings report and a roadmap your team can execute.',
  },
  {
    id: 'E.02',
    kind: 'PILOT',
    title: 'A Focused Integration Build',
    text: 'One team, one workflow, one working integration — shipped, measured, and documented. Proof in your own organization before you make platform decisions.',
  },
  {
    id: 'E.03',
    kind: 'EMBED',
    title: 'Ongoing Adoption Advisory',
    text: 'A standing seat at the table as AI rolls out across the company — keeping adoption ahead of capability, and people ahead of tools.',
  },
]

export function PracticeSection() {
  return (
    <section id="practice" className="border-t border-journal-line-strong">
      <div className="max-w-[1100px] mx-auto px-6 py-20 md:py-28">
        <FadeIn>
          <SectionHead id="§03" title="The Practice" note="Ways to engage" />
          <p className="font-journal-sans text-journal-ink-soft max-w-[620px] text-base leading-relaxed mb-14">
            Companies bring me in to make AI adoption real — not another pilot that dies in a slide
            deck. Three ways that happens:
          </p>
        </FadeIn>

        <div className="grid md:grid-cols-3 gap-px bg-journal-line border border-journal-line">
          {engagements.map((e, i) => (
            <FadeIn key={e.id} delay={i * 120} className="bg-journal-paper">
              <div className="p-8 md:p-10 h-full flex flex-col">
                <div className="flex items-baseline justify-between mb-6">
                  <span className="font-mono text-[11px] tracking-[0.2em] text-journal-rubric">{e.id}</span>
                  <span className="font-mono text-[9.5px] tracking-[0.26em] text-journal-ink-faint">
                    {e.kind}
                  </span>
                </div>
                <h3 className="font-journal font-medium text-journal-ink text-xl md:text-2xl mb-4">
                  {e.title}
                </h3>
                <p className="font-journal-sans text-journal-ink-soft text-[15px] leading-relaxed">
                  {e.text}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn>
          <div className="mt-12 flex flex-wrap items-center gap-5">
            <a
              href="mailto:kody@kochaver.com?subject=AI%20adoption"
              className="font-mono text-[11px] tracking-[0.2em] bg-journal-ink text-journal-paper px-7 py-4 hover:bg-journal-rubric transition-colors duration-200"
            >
              START WITH A CONVERSATION →
            </a>
            <span className="font-mono text-[10px] tracking-[0.16em] text-journal-ink-faint">
              KODY@KOCHAVER.COM — REPLIES IN ONE BUSINESS DAY
            </span>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
