import { FadeIn } from '@/components/shared/FadeIn'
import { SectionHead } from './SectionHead'

export interface EvidenceEntry {
  id: string
  name: string
  description: string
  status: 'shipped' | 'active' | 'growing'
  domain: string
}

const statusConfig: Record<EvidenceEntry['status'], { label: string; dotClass: string }> = {
  shipped: { label: 'SHIPPED', dotClass: 'bg-journal-ink-faint' },
  active: { label: 'ACTIVE BUILD', dotClass: 'bg-journal-green animate-status-pulse' },
  growing: { label: 'GROWING', dotClass: 'bg-journal-rubric' },
}

export function EvidenceSection({ entries }: { entries: EvidenceEntry[] }) {
  return (
    <section id="evidence" className="border-t border-journal-line-strong bg-journal-bright">
      <div className="max-w-[1100px] mx-auto px-6 py-20 md:py-28">
        <FadeIn>
          <SectionHead id="§02" title="The Evidence" note={`${entries.length} entries`} />
          <p className="font-journal-sans text-journal-ink-soft max-w-[620px] text-base leading-relaxed mb-14">
            Twenty years of the same shape of work: something complex goes in, something simple comes
            out, and it holds. Past and present, one ledger.
          </p>
        </FadeIn>

        <div className="border-t border-journal-line-strong">
          {entries.map((entry, i) => {
            const status = statusConfig[entry.status]
            return (
              <FadeIn key={entry.id} delay={Math.min(i * 80, 320)}>
                <div className="grid grid-cols-[44px_1fr] md:grid-cols-[64px_1fr_150px_140px] items-baseline gap-x-4 md:gap-x-6 gap-y-2 py-6 border-b border-journal-line transition-colors duration-200 hover:bg-journal-rubric/[0.05]">
                  <span className="font-mono text-[11px] text-journal-rubric pt-1">{entry.id}</span>
                  <div>
                    <h3 className="font-journal font-medium text-journal-ink text-xl md:text-2xl">
                      {entry.name}
                    </h3>
                    <p className="font-journal-sans text-journal-ink-soft text-[14.5px] leading-relaxed mt-2 max-w-[560px]">
                      {entry.description}
                    </p>
                  </div>
                  <span className="col-start-2 md:col-start-3 flex items-center gap-2 font-mono text-[9.5px] tracking-[0.16em] text-journal-ink-soft">
                    <span className={`w-[7px] h-[7px] rounded-full ${status.dotClass}`} />
                    {status.label}
                  </span>
                  <span className="col-start-2 md:col-start-4 md:text-right font-mono text-[9.5px] tracking-[0.14em] text-journal-ink-faint uppercase">
                    {entry.domain}
                  </span>
                </div>
              </FadeIn>
            )
          })}
        </div>

        <FadeIn>
          <p className="font-mono text-[10px] tracking-[0.16em] text-journal-ink-faint mt-8">
            FIGURES FOR EACH ENTRY — HAND-DRAWN SCHEMATICS — ARE IN PRODUCTION. EVIDENCE BEFORE
            ADJECTIVES.
          </p>
        </FadeIn>
      </div>
    </section>
  )
}
