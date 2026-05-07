import type { Metadata } from 'next'
import { getPayloadClient } from '@/lib/payload'
import { generatePortfolioMetadata } from '@/lib/metadata'
import { PortfolioNav } from '@/components/portfolio/PortfolioNav'
import { PortfolioFooter } from '@/components/portfolio/PortfolioFooter'
import { ConnectCard } from '@/components/portfolio/ConnectCard'
import { ContactForm } from '@/components/shared/ContactForm'
import { FadeIn } from '@/components/shared/FadeIn'

export const metadata: Metadata = generatePortfolioMetadata({
  title: 'Connect',
  description:
    'Get in touch — interested in AI integration, systems thinking, or just want to swap notes.',
  alternates: { canonical: '/connect' },
})

interface SocialLink {
  label: string
  handle: string
  url: string
}

const fallbackLinks: SocialLink[] = [
  { label: 'LinkedIn', handle: '/in/kodykochaver', url: 'https://linkedin.com/in/kodykochaver' },
  { label: 'GitHub', handle: 'Coming soon', url: '#' },
  { label: 'Blog', handle: 'thesaunabuild.com', url: 'https://thesaunabuild.com' },
  { label: 'Email', handle: 'Say hello', url: 'mailto:kody@kochaver.com' },
]

export default async function ConnectPage() {
  let links: SocialLink[] = fallbackLinks

  try {
    const payload = await getPayloadClient()
    const settings = await payload.findGlobal({ slug: 'portfolio-settings' })
    if (settings && Array.isArray(settings.socialLinks) && settings.socialLinks.length > 0) {
      links = settings.socialLinks
        .filter((l: any) => l?.label && l?.url)
        .map((l: any) => ({
          label: l.label as string,
          handle: (l.handle as string) || '',
          url: l.url as string,
        }))
    }
  } catch {
    // Database not connected — fall back silently
  }

  return (
    <main className="min-h-screen bg-portfolio-bg text-portfolio-text">
      <PortfolioNav />

      <section className="bg-portfolio-dark text-portfolio-text-on-dark px-6 pt-32 pb-20 md:pt-40 md:pb-24">
        <div className="max-w-[900px] mx-auto">
          <span className="block font-mono text-[0.62rem] uppercase tracking-[0.15em] text-portfolio-accent mb-4">
            Connect
          </span>
          <h1 className="font-instrument text-[2.8rem] md:text-[3.5rem] tracking-[-0.02em] leading-tight">
            Let’s build something.
          </h1>
          <p className="font-sans font-light text-portfolio-text-dimmed text-base md:text-lg mt-4 max-w-2xl leading-relaxed">
            Interested in AI integration, systems thinking, or just want to swap notes on what
            you’re building — I’m always up for the conversation.
          </p>
        </div>
      </section>

      <FadeIn>
        <section className="bg-white py-16 md:py-24 px-6">
          <div className="max-w-[900px] mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
              {links.map((link) => (
                <ConnectCard
                  key={link.label}
                  label={link.label}
                  handle={link.handle}
                  url={link.url}
                />
              ))}
            </div>

            <div className="border-t border-portfolio-border pt-12">
              <span className="block font-mono text-[0.62rem] uppercase tracking-[0.15em] text-portfolio-accent mb-4">
                Send a Note
              </span>
              <h2 className="font-instrument text-[2rem] tracking-[-0.02em] text-portfolio-text mb-8">
                Drop a line.
              </h2>
              <div className="max-w-2xl">
                <ContactForm site="portfolio" />
              </div>
            </div>
          </div>
        </section>
      </FadeIn>

      <PortfolioFooter />
    </main>
  )
}
