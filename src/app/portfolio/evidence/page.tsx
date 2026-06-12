import type { Metadata } from 'next'
import Link from 'next/link'
import { generatePortfolioMetadata } from '@/lib/metadata'
import { evidenceEntries } from '@/lib/evidence'
import { JournalNav } from '@/components/portfolio/journal/JournalNav'
import { JournalFooter } from '@/components/portfolio/journal/JournalFooter'
import { SectionHead } from '@/components/portfolio/journal/SectionHead'
import { FadeIn } from '@/components/shared/FadeIn'

export const metadata: Metadata = generatePortfolioMetadata({
  title: 'The Evidence',
  description:
    'Twenty years of the same shape of work: something complex goes in, something simple comes out, and it holds. Six entries, one ledger.',
  alternates: { canonical: '/evidence' },
})

export default function EvidenceIndexPage() {
  return (
    <main className="min-h-screen bg-journal-paper text-journal-ink">
      <JournalNav />

      <div className="pt-14 border-b border-journal-line">
        <div className="max-w-[1100px] mx-auto px-6 py-3 flex items-center justify-between font-mono text-[10px] tracking-[0.18em] text-journal-ink-soft">
          <span>
            THE JOURNAL OF <span className="text-journal-ink font-medium">ARTIFICIAL INTEGRATION</span>
          </span>
          <span className="text-journal-ink-faint">REV 2026.06</span>
        </div>
      </div>

      <section className="max-w-[1100px] mx-auto px-6 pt-16 md:pt-24 pb-20 md:pb-28">
        <div className="opacity-0 animate-hero-fade-in" style={{ animationDelay: '0ms' }}>
          <SectionHead id="§02" title="The Evidence" note={`${evidenceEntries.length} entries`} />
          <p className="font-journal-sans text-journal-ink-soft max-w-[620px] text-base leading-relaxed mb-14">
            Twenty years of the same shape of work: something complex goes in, something simple
            comes out, and it holds. Every entry follows the same anatomy — the complex, the work,
            the simple, one figure, one outcome.
          </p>
        </div>

        <div
          className="border-t border-journal-line-strong opacity-0 animate-hero-fade-in"
          style={{ animationDelay: '160ms' }}
        >
          {evidenceEntries.map((entry) => {
            const isShipped = entry.status === 'shipped'
            return (
              <Link
                key={entry.slug}
                href={`/evidence/${entry.slug}`}
                className="grid grid-cols-[44px_1fr] md:grid-cols-[64px_1fr_150px_140px] items-baseline gap-x-4 md:gap-x-6 gap-y-2 py-6 border-b border-journal-line transition-colors duration-200 hover:bg-journal-rubric/[0.05] group"
              >
                <span className="font-mono text-[11px] text-journal-rubric pt-1">{entry.id}</span>
                <div>
                  <h2 className="font-journal font-medium text-journal-ink text-xl md:text-2xl group-hover:text-journal-rubric transition-colors duration-200">
                    {entry.name}{' '}
                    <em className="italic font-normal text-journal-ink-soft">{entry.titleSuffix}</em>
                  </h2>
                  <p className="font-journal-sans text-journal-ink-soft text-[14.5px] leading-relaxed mt-2 max-w-[560px]">
                    {entry.shortDescription}
                  </p>
                </div>
                <span className="col-start-2 md:col-start-3 flex items-center gap-2 font-mono text-[9.5px] tracking-[0.16em] text-journal-ink-soft">
                  <span
                    className={`w-[7px] h-[7px] rounded-full ${
                      isShipped ? 'bg-journal-ink-faint' : 'bg-journal-green animate-status-pulse'
                    }`}
                  />
                  {isShipped ? 'SHIPPED' : 'ACTIVE BUILD'}
                </span>
                <span className="col-start-2 md:col-start-4 md:text-right font-mono text-[9.5px] tracking-[0.14em] text-journal-ink-faint uppercase">
                  {entry.domain}
                </span>
              </Link>
            )
          })}
        </div>

        <FadeIn>
          <p className="font-mono text-[10px] tracking-[0.16em] text-journal-ink-faint mt-8">
            FIGURES FOR EACH ENTRY — HAND-DRAWN SCHEMATICS — ARE IN PRODUCTION. EVIDENCE BEFORE
            ADJECTIVES.
          </p>
        </FadeIn>
      </section>

      <JournalFooter />
    </main>
  )
}
