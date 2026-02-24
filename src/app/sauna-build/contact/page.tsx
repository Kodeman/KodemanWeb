import { getPayloadClient } from '@/lib/payload'
import { generateSaunaMetadata } from '@/lib/metadata'
import { SaunaNav } from '@/components/sauna-build/SaunaNav'
import { SaunaFooter } from '@/components/sauna-build/SaunaFooter'
import { ContactForm } from '@/components/shared/ContactForm'

export const metadata = generateSaunaMetadata({
  title: 'Contact',
  description: 'Get in touch with The Sauna Build. Share your story, ask questions, or connect with the community.',
  alternates: { canonical: '/contact' },
})

export default async function SaunaBuildContactPage() {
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
        <div className="max-w-[960px] mx-auto px-6 pt-12 pb-16">
          <h1 className="font-dm-serif text-4xl mb-2 text-sauna-text">Join the Journey</h1>
          <p className="font-sans text-sauna-text-secondary mb-10">
            Whether you have a question, a story to share, or just want to say hello, we are here.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="font-dm-serif text-xl mb-6 text-sauna-text">Send a Message</h2>
              <ContactForm site="sauna-build" />
            </div>

            {/* Social Links Sidebar */}
            <div>
              <h2 className="font-dm-serif text-xl mb-6 text-sauna-text">Find Us Elsewhere</h2>
              {socialLinks.length > 0 ? (
                <div className="space-y-4">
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
              ) : (
                <div className="rounded-lg border border-sauna-border bg-white p-6">
                  <p className="font-sans text-sm text-sauna-text-muted">
                    Social links coming soon. Use the form to reach out directly.
                  </p>
                </div>
              )}

              <div className="mt-8 rounded-lg border border-sauna-border bg-white p-6">
                <h3 className="font-dm-serif text-lg mb-2 text-sauna-text">
                  Want to be Featured?
                </h3>
                <p className="font-sans text-sm text-sauna-text-secondary">
                  We are always looking for stories from the community. If you have a build,
                  recovery journey, or design to share, let us know through the form.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <SaunaFooter socialLinks={socialLinks} />
    </main>
  )
}
