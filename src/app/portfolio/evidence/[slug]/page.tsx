import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import { generatePortfolioMetadata } from '@/lib/metadata'
import { evidenceEntries, getEvidenceEntry } from '@/lib/evidence'
import { JournalNav } from '@/components/portfolio/journal/JournalNav'
import { JournalFooter } from '@/components/portfolio/journal/JournalFooter'
import { FadeIn } from '@/components/shared/FadeIn'

interface EntryPageProps {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return evidenceEntries.map((entry) => ({ slug: entry.slug }))
}

export async function generateMetadata({ params }: EntryPageProps): Promise<Metadata> {
  const { slug } = await params
  const entry = getEvidenceEntry(slug)
  if (!entry) return { title: 'Entry Not Found' }
  return generatePortfolioMetadata({
    title: `${entry.name} — ${entry.titleSuffix.replace(/\.$/, '')}`,
    description: entry.shortDescription,
    alternates: { canonical: `/evidence/${entry.slug}` },
  })
}

export default async function EvidenceEntryPage({ params }: EntryPageProps) {
  const { slug } = await params
  const entry = getEvidenceEntry(slug)
  if (!entry) notFound()

  const index = evidenceEntries.findIndex((e) => e.slug === entry.slug)
  const prev = evidenceEntries[index - 1]
  const next = evidenceEntries[index + 1]
  const isShipped = entry.status === 'shipped'

  return (
    <main className="min-h-screen bg-journal-paper text-journal-ink">
      <JournalNav />

      {/* Running header */}
      <div className="pt-14 border-b border-journal-line-strong bg-journal-bright">
        <div className="max-w-[1100px] mx-auto px-6 py-3 flex items-center justify-between font-mono text-[10px] tracking-[0.2em]">
          <Link href="/evidence" className="text-journal-ink-faint hover:text-journal-rubric transition-colors duration-200">
            <span className="text-journal-rubric font-medium">§02</span> THE EVIDENCE
          </Link>
          <span className="text-journal-ink-faint">
            ENTRY {entry.id} / {String(evidenceEntries.length).padStart(2, '0')}
          </span>
        </div>
      </div>

      <article className="max-w-[1100px] mx-auto px-6 pt-14 md:pt-20 pb-20 md:pb-28">
        {/* Title + status */}
        <div className="flex flex-wrap items-start justify-between gap-6 opacity-0 animate-hero-fade-in" style={{ animationDelay: '0ms' }}>
          <h1 className="font-journal font-medium text-journal-ink leading-[1.08] tracking-[-0.015em] text-[clamp(34px,5.4vw,64px)] max-w-[18ch]">
            {entry.name} —{' '}
            <em className="italic font-normal text-journal-rubric">{entry.titleSuffix}</em>
          </h1>
          <span
            className={`flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] border px-4 py-2.5 mt-3 ${
              isShipped
                ? 'text-journal-ink-soft border-journal-line-strong'
                : 'text-journal-green border-journal-green'
            }`}
          >
            <span
              className={`w-[6px] h-[6px] rounded-full ${
                isShipped ? 'bg-journal-ink-faint' : 'bg-journal-green animate-status-pulse'
              }`}
            />
            {isShipped ? 'SHIPPED' : 'ACTIVE BUILD'}
          </span>
        </div>

        {/* Metadata before narrative */}
        <div
          className="grid sm:grid-cols-3 border-y border-journal-line-strong mt-10 md:mt-14 opacity-0 animate-hero-fade-in"
          style={{ animationDelay: '140ms' }}
        >
          {[
            { k: 'ROLE', v: entry.role },
            { k: 'SCOPE', v: entry.scope },
            { k: 'AUDIENCE', v: entry.audience },
          ].map((m, i) => (
            <div
              key={m.k}
              className={`py-5 ${i > 0 ? 'sm:border-l sm:border-journal-line sm:pl-6' : ''} ${
                i > 0 ? 'border-t border-journal-line sm:border-t-0' : ''
              }`}
            >
              <span className="block font-mono text-[9px] tracking-[0.28em] text-journal-ink-faint mb-1.5">
                {m.k}
              </span>
              <span className="font-mono text-[12px] tracking-[0.1em] uppercase text-journal-ink">
                {m.v}
              </span>
            </div>
          ))}
        </div>

        {/* Narrative — three columns that line up with the metadata row above */}
        <div
          className="grid gap-9 lg:grid-cols-3 lg:gap-0 mt-12 md:mt-16 opacity-0 animate-hero-fade-in"
          style={{ animationDelay: '280ms' }}
        >
          {[
            { k: 'THE COMPLEX', v: entry.complex },
            { k: 'THE WORK', v: entry.work },
            { k: 'THE SIMPLE', v: entry.simple },
          ].map((block, i) => (
            <div key={block.k} className={i > 0 ? 'lg:pl-6' : 'lg:pr-6'}>
              <p className="font-mono text-[10px] tracking-[0.3em] text-journal-rubric mb-2.5">
                {block.k}
              </p>
              <p className="font-journal-sans text-journal-ink-soft text-[16.5px] leading-relaxed max-w-[620px]">
                {block.v}
              </p>
            </div>
          ))}
        </div>

        {/* Outcome line */}
        <div
          className="border-t border-journal-line-strong mt-14 md:mt-20 pt-8 flex flex-wrap items-baseline gap-x-8 gap-y-2 opacity-0 animate-hero-fade-in"
          style={{ animationDelay: '420ms' }}
        >
          <p className="font-journal font-medium text-journal-ink text-[clamp(24px,3.4vw,40px)] leading-snug text-balance">
            {entry.outcome.lead} <span className="text-journal-rubric">{entry.outcome.accent}</span>
          </p>
          <span className="font-mono text-[9.5px] tracking-[0.24em] text-journal-ink-faint">
            OUTCOME, IN ONE LINE
          </span>
        </div>

        {/* Pager */}
        <FadeIn>
          <nav className="border-t border-journal-line mt-16 pt-6 flex justify-between gap-6 font-mono text-[10px] tracking-[0.16em]">
            {prev ? (
              <Link
                href={`/evidence/${prev.slug}`}
                className="text-journal-ink-faint hover:text-journal-rubric transition-colors duration-200"
              >
                ← {prev.id} {prev.name.toUpperCase()}
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link
                href={`/evidence/${next.slug}`}
                className="text-journal-ink-faint hover:text-journal-rubric transition-colors duration-200 text-right"
              >
                {next.id} {next.name.toUpperCase()} →
              </Link>
            ) : (
              <span />
            )}
          </nav>
        </FadeIn>
      </article>

      <JournalFooter />
    </main>
  )
}
