export function JournalFooter() {
  return (
    <footer className="border-t border-journal-line-strong">
      <div className="max-w-[1100px] mx-auto px-6 py-10 flex flex-col md:flex-row md:items-baseline md:justify-between gap-4">
        <p className="font-journal italic text-journal-ink-soft text-lg">
          A thesis, maintained like a system.
        </p>
        <div className="font-mono text-[9.5px] tracking-[0.16em] text-journal-ink-faint leading-relaxed">
          <p>SET IN FRAUNCES &amp; JETBRAINS MONO · REV 2026.06 · BUILT WITH INTENTION</p>
          <p className="mt-1">
            © 2026 KODY KOCHAVER · ELSEWHERE:{' '}
            <a
              href="https://thesaunabuild.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-journal-ink-soft hover:text-journal-rubric transition-colors duration-200"
            >
              THESAUNABUILD.COM
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
