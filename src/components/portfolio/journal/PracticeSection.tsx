import { FadeIn } from '@/components/shared/FadeIn'
import { SectionHead } from './SectionHead'

// Presented as method, not offers — Kody isn't publicly available for
// engagements while employed; this section documents how adoption work runs.
const phases = [
  {
    id: 'P.01',
    kind: 'ASSESS',
    title: 'Start inside the workflows',
    text: 'Adoption work starts where the work actually happens — not in a tooling matrix. Where AI fits, where it doesn’t, and the integration gaps no vendor demo will surface.',
  },
  {
    id: 'P.02',
    kind: 'PILOT',
    title: 'Prove it on one workflow',
    text: 'One team, one workflow, one working integration — shipped, measured, documented. Proof inside the organization before any platform decision gets made.',
  },
  {
    id: 'P.03',
    kind: 'EMBED',
    title: 'Keep people ahead of tools',
    text: 'Adoption isn’t a launch, it’s a practice — measured by whether teams get more capable, not more dependent. The rollout is the easy part; the habits are the work.',
  },
]

export function PracticeSection() {
  return (
    <section id="practice" className="border-t border-journal-line-strong">
      <div className="max-w-[1100px] mx-auto px-6 py-20 md:py-28">
        <FadeIn>
          <SectionHead id="§03" title="The Practice" note="How adoption work runs" />
          <p className="font-journal-sans text-journal-ink-soft max-w-[620px] text-base leading-relaxed mb-14">
            Most AI rollouts die as pilots in a slide deck. The ones that stick follow the same
            three-phase shape — the playbook this practice is built on:
          </p>
        </FadeIn>

        <div className="grid md:grid-cols-3 gap-px bg-journal-line border border-journal-line">
          {phases.map((p, i) => (
            <FadeIn key={p.id} delay={i * 120} className="bg-journal-paper">
              <div className="p-8 md:p-10 h-full flex flex-col">
                <div className="flex items-baseline justify-between mb-6">
                  <span className="font-mono text-[11px] tracking-[0.2em] text-journal-rubric">{p.id}</span>
                  <span className="font-mono text-[9.5px] tracking-[0.26em] text-journal-ink-faint">
                    {p.kind}
                  </span>
                </div>
                <h3 className="font-journal font-medium text-journal-ink text-xl md:text-2xl mb-4">
                  {p.title}
                </h3>
                <p className="font-journal-sans text-journal-ink-soft text-[15px] leading-relaxed">
                  {p.text}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn>
          <p className="font-journal-sans text-journal-ink-soft text-[15px] leading-relaxed mt-12 max-w-[620px]">
            Working through an adoption problem and want to swap notes?{' '}
            <a href="mailto:kody@kochaver.com" className="journal-link text-journal-rubric">
              I&apos;m always up for the conversation.
            </a>
          </p>
        </FadeIn>
      </div>
    </section>
  )
}
