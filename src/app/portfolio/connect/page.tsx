import type { Metadata } from 'next'
import { getPayloadClient } from '@/lib/payload'
import { generatePortfolioMetadata } from '@/lib/metadata'
import { JournalNav } from '@/components/portfolio/journal/JournalNav'
import { JournalFooter } from '@/components/portfolio/journal/JournalFooter'
import { SectionHead } from '@/components/portfolio/journal/SectionHead'
import { ContactForm } from '@/components/shared/ContactForm'
import { FadeIn } from '@/components/shared/FadeIn'

export const metadata: Metadata = generatePortfolioMetadata({
  title: 'Contact',
  description:
    'Working on AI adoption, building something, or just want to swap notes — always up for the conversation.',
  alternates: { canonical: '/connect' },
})

interface SocialLink {
  label: string
  handle: string
  url: string
}

const fallbackLinks: SocialLink[] = [
  { label: 'Email', handle: 'kody@kochaver.com', url: 'mailto:kody@kochaver.com' },
  { label: 'LinkedIn', handle: '/in/kodykochaver', url: 'https://linkedin.com/in/kodykochaver' },
  { label: 'GitHub', handle: 'Kodeman', url: 'https://github.com/Kodeman' },
]

export default async function ConnectPage() {
  let links: SocialLink[] = fallbackLinks

  try {
    const payload = await getPayloadClient()
    const settings = await payload.findGlobal({ slug: 'portfolio-settings' })
    if (settings && Array.isArray(settings.socialLinks) && settings.socialLinks.length > 0) {
      const filtered = settings.socialLinks
        .filter((l: any) => l?.label && l?.url && !String(l.url).includes('thesaunabuild.com'))
        .map((l: any) => ({
          label: l.label as string,
          handle: (l.handle as string) || '',
          url: l.url as string,
        }))
      if (filtered.length) {
        links = filtered.sort((a: SocialLink, b: SocialLink) =>
          a.url.startsWith('mailto:') ? -1 : b.url.startsWith('mailto:') ? 1 : 0,
        )
      }
    }
  } catch {
    // Database not connected — fall back silently
  }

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
          <SectionHead id="§05" title="Contact" note="Direct" />
          <p className="font-journal-sans text-journal-ink-soft max-w-[620px] text-base leading-relaxed mb-14">
            Working on AI adoption, building something, or just want to swap notes — I&apos;m always
            up for the conversation. Write directly.
          </p>
        </div>

        <div
          className="border-t border-journal-line-strong opacity-0 animate-hero-fade-in"
          style={{ animationDelay: '160ms' }}
        >
          {links.map((link) => (
            <a
              key={link.label}
              href={link.url}
              target={link.url.startsWith('http') ? '_blank' : undefined}
              rel={link.url.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="grid grid-cols-[100px_1fr_auto] items-baseline gap-4 py-4 border-b border-journal-line transition-colors duration-200 hover:bg-journal-rubric/[0.05] group"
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

        <FadeIn>
          <div className="mt-16 md:mt-20 max-w-[680px]">
            <p className="font-mono text-[10px] tracking-[0.3em] text-journal-rubric mb-3">
              OR SEND A NOTE
            </p>
            <h2 className="font-journal font-medium text-journal-ink text-2xl md:text-3xl mb-8">
              Drop a line.
            </h2>
            <ContactForm site="portfolio" />
          </div>
        </FadeIn>
      </section>

      <JournalFooter />
    </main>
  )
}
