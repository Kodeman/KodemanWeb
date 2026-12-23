interface ContentsRow {
  id: string
  name: string
  note: string
  anchor: string
}

const contents: ContentsRow[] = [
  { id: '§01', name: 'The Argument', note: 'Three principles', anchor: 'argument' },
  { id: '§02', name: 'The Evidence', note: 'Six entries', anchor: 'evidence' },
  { id: '§03', name: 'The Practice', note: 'Ways to engage', anchor: 'practice' },
  { id: '§04', name: 'The Writing', note: 'Essays & notes', anchor: 'writing' },
  { id: '§05', name: 'Contact', note: 'Direct', anchor: 'contact' },
]

interface JournalMastheadProps {
  lede: string
  thesisHref: string
}

// Above-the-fold content animates with CSS only (opacity-0 + animate-hero-fade-in,
// same pattern as the old hero) — it must never depend on JS/IntersectionObserver
// to become visible.
export function JournalMasthead({ lede, thesisHref }: JournalMastheadProps) {
  return (
    <header className="pt-14">
      {/* Status strip */}
      <div className="border-b border-journal-line">
        <div className="max-w-[1100px] mx-auto px-6 py-3 flex items-center justify-between font-mono text-[10px] tracking-[0.18em] text-journal-ink-soft">
          <span className="hidden sm:inline">
            THE JOURNAL OF <span className="text-journal-ink font-medium">ARTIFICIAL INTEGRATION</span>
          </span>
          <span className="sm:hidden">ARTIFICIAL INTEGRATION</span>
          <span className="text-journal-ink-faint">REV 2026.06</span>
        </div>
      </div>

      <div className="max-w-[1100px] mx-auto px-6">
        {/* Masthead */}
        <div className="pt-16 md:pt-24 pb-12 md:pb-16">
          <p
            className="font-mono text-[11px] tracking-[0.42em] text-journal-rubric mb-8 opacity-0 animate-hero-fade-in"
            style={{ animationDelay: '0ms' }}
          >
            A WORKING THESIS, MAINTAINED LIKE A SYSTEM
          </p>

          <h1
            className="font-journal font-medium text-journal-ink leading-[0.98] tracking-[-0.02em] text-[clamp(52px,9.5vw,124px)] opacity-0 animate-hero-fade-in"
            style={{ animationDelay: '120ms' }}
          >
            Artificial
            <br />
            Integration<span className="text-journal-rubric">.</span>
          </h1>

          <p
            className="font-journal italic text-journal-ink-soft text-lg md:text-2xl mt-8 opacity-0 animate-hero-fade-in"
            style={{ animationDelay: '260ms' }}
          >
            by Kody Kochaver — twenty years making complex systems simple
          </p>

          <p
            className="font-journal-sans text-journal-ink-soft text-base md:text-lg leading-relaxed max-w-[560px] mt-8 opacity-0 animate-hero-fade-in"
            style={{ animationDelay: '380ms' }}
          >
            {lede}
          </p>

          <div
            className="flex flex-wrap items-center gap-4 mt-10 opacity-0 animate-hero-fade-in"
            style={{ animationDelay: '500ms' }}
          >
            <a
              href={thesisHref}
              className="font-mono text-[11px] tracking-[0.2em] bg-journal-ink text-journal-paper px-7 py-4 hover:bg-journal-rubric transition-colors duration-200"
            >
              READ THE THESIS →
            </a>
            <a
              href="#practice"
              className="font-mono text-[11px] tracking-[0.2em] border border-journal-line-strong text-journal-ink px-7 py-4 hover:border-journal-rubric hover:text-journal-rubric transition-colors duration-200"
            >
              HOW I WORK
            </a>
          </div>

          <p
            className="font-mono text-[10px] tracking-[0.22em] text-journal-ink-faint mt-12 opacity-0 animate-hero-fade-in"
            style={{ animationDelay: '620ms' }}
          >
            PREVIOUSLY: <span className="text-journal-ink-soft">JYDO · BLACKTEE · AVIDEX</span> — FOCUS:
            AI ADOPTION &amp; INTEGRATION
          </p>
          <p
            className="font-mono text-[10px] tracking-[0.22em] text-journal-ink-faint mt-2.5 opacity-0 animate-hero-fade-in"
            style={{ animationDelay: '620ms' }}
          >
            CERTIFICATE:{' '}
            <span className="text-journal-ink-soft">
              MIT SLOAN EXECUTIVE EDUCATION · AI ADOPTION · 2026
            </span>
          </p>
        </div>

        {/* Contents ledger */}
        <div
          className="border-t border-journal-line-strong pb-20 md:pb-28 opacity-0 animate-hero-fade-in"
          style={{ animationDelay: '740ms' }}
        >
          <p className="font-mono text-[10px] tracking-[0.3em] text-journal-rubric pt-5 pb-2">CONTENTS</p>
          <div>
            {contents.map((row, i) => (
              <a
                key={row.id}
                href={`#${row.anchor}`}
                className={
                  'grid grid-cols-[56px_1fr_auto] items-baseline gap-4 py-3.5 transition-colors duration-200 hover:bg-journal-rubric/[0.07] ' +
                  (i > 0 ? 'border-t border-journal-line' : '')
                }
              >
                <span className="font-mono text-[11px] text-journal-rubric">{row.id}</span>
                <span className="font-journal text-lg md:text-xl text-journal-ink">{row.name}</span>
                <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-journal-ink-faint">
                  {row.note}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </header>
  )
}
