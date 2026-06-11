import { FadeIn } from '@/components/shared/FadeIn'
import { SectionHead } from './SectionHead'

export interface SocialLink {
  label: string
  handle: string
  url: string
}

export function ContactColophon({ links }: { links: SocialLink[] }) {
  return (
    <section id="contact" className="border-t border-journal-line-strong">
      <div className="max-w-[1100px] mx-auto px-6 py-20 md:py-28">
        <FadeIn>
          <SectionHead id="§05" title="Contact" note="Direct" />
          <p className="font-journal-sans text-journal-ink-soft max-w-[620px] text-base leading-relaxed mb-14">
            Weighing AI adoption for your organization — or just want a second set of eyes on an
            integration problem? Write directly.
          </p>
        </FadeIn>

        <FadeIn delay={100}>
          <div className="border-t border-journal-line-strong">
            {links.map((link, i) => (
              <a
                key={link.label}
                href={link.url}
                target={link.url.startsWith('http') ? '_blank' : undefined}
                rel={link.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                className={
                  'grid grid-cols-[100px_1fr_auto] items-baseline gap-4 py-4 border-b border-journal-line transition-colors duration-200 hover:bg-journal-rubric/[0.05] group'
                }
              >
                <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-journal-rubric">
                  {link.label}
                </span>
                <span className="font-journal text-lg text-journal-ink group-hover:text-journal-rubric transition-colors duration-200">
                  {link.handle}
                </span>
                <span className="font-mono text-[11px] text-journal-ink-faint">→</span>
              </a>
            ))}
          </div>
        </FadeIn>
      </div>

      {/* Colophon / footer */}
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
    </section>
  )
}
