import { getPayloadClient } from '@/lib/payload'
import { generateSaunaMetadata } from '@/lib/metadata'
import { SaunaNav } from '@/components/sauna-build/SaunaNav'
import { SaunaFooter } from '@/components/sauna-build/SaunaFooter'
import Link from 'next/link'

export const metadata = generateSaunaMetadata({
  title: 'Community',
  description: 'Join The Sauna Build community. Connect with builders, share your story, and explore recovery together.',
  alternates: { canonical: '/community' },
})

export default async function SaunaBuildCommunityPage() {
  let settings: any = null

  try {
    const payload = await getPayloadClient()
    settings = await payload.findGlobal({ slug: 'sauna-build-settings' })
  } catch {
    // Database not connected - render with fallback data
  }

  const socialLinks = settings?.socialLinks || []

  return (
    <main className="min-h-screen flex flex-col">
      <SaunaNav />
      <div className="bg-sauna-bg flex-1">
        <div className="max-w-[720px] mx-auto px-6 pt-12 pb-16">
          <h1 className="font-dm-serif text-4xl mb-6 text-sauna-text">Community</h1>
          <p className="font-sans text-sauna-text-secondary text-[1.05rem] leading-[1.85] mb-8">
            The Sauna Build is more than a construction project. It is a community of people who
            believe in the healing power of heat, cold, and honest conversation. Whether you are
            building your own sauna, exploring recovery practices, or simply curious about the
            journey, you are welcome here.
          </p>

          {/* Social Links */}
          {socialLinks.length > 0 && (
            <div className="mb-12">
              <h2 className="font-dm-serif text-2xl mb-6 text-sauna-text">Connect With Us</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {socialLinks.map((link: any) => (
                  <a
                    key={link.platform}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-lg border border-sauna-border bg-white p-4 hover:border-sauna-accent/30 hover:shadow-sm transition-all"
                  >
                    <span className="font-mono text-sm uppercase tracking-wider text-sauna-accent">
                      {link.platform}
                    </span>
                    <span className="font-sans text-sm text-sauna-text-muted">
                      Follow along
                    </span>
                  </a>
                ))}
              </div>
            </div>
          )}

          {socialLinks.length === 0 && (
            <div className="mb-12">
              <h2 className="font-dm-serif text-2xl mb-6 text-sauna-text">Connect With Us</h2>
              <p className="font-sans text-sauna-text-muted text-sm">
                Social links coming soon. In the meantime, reach out through our contact page.
              </p>
            </div>
          )}

          {/* Share Your Story */}
          <div className="rounded-lg border border-sauna-border bg-white p-8 text-center">
            <h2 className="font-dm-serif text-2xl mb-3 text-sauna-text">Share Your Story</h2>
            <p className="font-sans text-sm text-sauna-text-secondary mb-6 max-w-md mx-auto">
              Have a build of your own, a recovery journey, or a design you are proud of? We would
              love to feature your story and share it with the community.
            </p>
            <Link
              href="/sauna-build/contact"
              className="inline-block bg-sauna-accent text-white px-6 py-2.5 rounded font-mono text-xs uppercase tracking-wider hover:bg-sauna-accent-hover transition-colors"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </div>
      <SaunaFooter socialLinks={socialLinks} />
    </main>
  )
}
