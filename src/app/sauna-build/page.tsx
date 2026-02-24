import { getPayloadClient } from '@/lib/payload'
import { blogJsonLd } from '@/lib/metadata'
import { formatDate, calculateReadingTime } from '@/lib/utils'
import { RichText } from '@/components/shared/RichText'
import { SaunaNav } from '@/components/sauna-build/SaunaNav'
import { SaunaHero } from '@/components/sauna-build/SaunaHero'
import { PostCard } from '@/components/sauna-build/PostCard'
import { NewsletterSignup } from '@/components/sauna-build/NewsletterSignup'
import { SaunaFooter } from '@/components/sauna-build/SaunaFooter'
import { FadeIn } from '@/components/shared/FadeIn'

export default async function SaunaBuildHomePage() {
  let settings: any = null
  let posts: any[] = []

  try {
    const payload = await getPayloadClient()
    settings = await payload.findGlobal({ slug: 'sauna-build-settings' })
    const result = await payload.find({
      collection: 'posts',
      where: {
        and: [
          { site: { equals: 'sauna-build' } },
          { status: { equals: 'published' } },
        ],
      },
      sort: '-publishedDate',
      limit: 4,
      depth: 1,
    })
    posts = result.docs
  } catch {
    // Database not connected - render with fallback data
  }

  const buildingContent = settings?.buildingSection?.content
  const communityContent = settings?.communitySection?.content
  const inspirationContent = settings?.inspirationSection?.content
  const socialLinks = settings?.socialLinks

  return (
    <main className="min-h-screen bg-sauna-bg text-sauna-text">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd()) }}
      />
      <SaunaNav />
      <SaunaHero />

      {/* Building Section */}
      <section className="bg-sauna-bg py-16 md:py-24">
        <FadeIn>
          <div className="max-w-[720px] mx-auto px-6">
            <h2 className="font-dm-serif text-3xl mb-8">
              {settings?.buildingSection?.heading || 'The Build'}
            </h2>
            {buildingContent ? (
              <RichText content={buildingContent} site="sauna-build" />
            ) : (
              <p className="font-sans text-sauna-text-secondary text-[1.05rem] leading-[1.85]">
                What started as a simple idea became something far greater. Follow along as we document every cut, every joint, and every lesson learned in this DIY sauna build journey.
              </p>
            )}
          </div>
        </FadeIn>
      </section>

      {/* Community Section */}
      <section className="bg-white py-16 md:py-24">
        <FadeIn>
          <div className="max-w-[720px] mx-auto px-6">
            <h2 className="font-dm-serif text-3xl mb-8">
              {settings?.communitySection?.heading || 'Community'}
            </h2>
            {communityContent ? (
              <RichText content={communityContent} site="sauna-build" />
            ) : (
              <p className="font-sans text-sauna-text-secondary text-[1.05rem] leading-[1.85]">
                This project is about more than wood and heat. It is about recovery, connection, and the people who share in this journey. We are building something together.
              </p>
            )}
          </div>
        </FadeIn>
      </section>

      {/* Inspiration Section */}
      <section className="bg-sauna-bg py-16 md:py-24">
        <FadeIn>
          <div className="max-w-[720px] mx-auto px-6">
            <h2 className="font-dm-serif text-3xl mb-8">
              {settings?.inspirationSection?.heading || 'Inspiration'}
            </h2>
            {inspirationContent ? (
              <RichText content={inspirationContent} site="sauna-build" />
            ) : (
              <p className="font-sans text-sauna-text-secondary text-[1.05rem] leading-[1.85]">
                Every great build starts with a spark. Explore the ideas, traditions, and moments of clarity that shaped the vision for this sauna.
              </p>
            )}
          </div>
        </FadeIn>
      </section>

      {/* Blog Teaser */}
      <section className="bg-white py-16 md:py-24">
        <FadeIn>
          <div className="max-w-[960px] mx-auto px-6">
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.15em] text-sauna-accent mb-2">
              FOLLOW THE JOURNEY
            </p>
            <h2 className="font-dm-serif text-3xl mb-8">Latest Posts</h2>
            {posts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {posts.map((post: any) => (
                  <PostCard
                    key={post.id}
                    title={post.title}
                    slug={post.slug}
                    excerpt={post.excerpt}
                    categoryName={
                      typeof post.category === 'object'
                        ? post.category?.name
                        : undefined
                    }
                    categorySlug={
                      typeof post.category === 'object'
                        ? post.category?.slug
                        : undefined
                    }
                    publishedDate={
                      post.publishedDate
                        ? formatDate(post.publishedDate)
                        : undefined
                    }
                    readingTime={
                      post.content
                        ? calculateReadingTime(
                            JSON.stringify(post.content),
                          )
                        : undefined
                    }
                    featuredImageUrl={
                      typeof post.featuredImage === 'object'
                        ? post.featuredImage?.url
                        : undefined
                    }
                  />
                ))}
              </div>
            ) : (
              <p className="font-sans text-sauna-text-muted text-sm">
                Posts are on the way. Check back soon.
              </p>
            )}
          </div>
        </FadeIn>
      </section>

      {/* Coming Soon */}
      <section className="bg-sauna-bg py-12 text-center">
        <p className="font-sans text-sauna-text-muted text-sm">
          Build Documents and Guides &mdash; Coming Soon
        </p>
      </section>

      <NewsletterSignup />
      <SaunaFooter socialLinks={socialLinks} />
    </main>
  )
}
