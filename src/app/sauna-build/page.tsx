import { getPayloadClient } from '@/lib/payload'
import { blogJsonLd } from '@/lib/metadata'
import { formatDate, calculateReadingTime } from '@/lib/utils'
import { RichText } from '@/components/shared/RichText'
import { SaunaNav } from '@/components/sauna-build/SaunaNav'
import { SaunaHero } from '@/components/sauna-build/SaunaHero'
import { PostCard } from '@/components/sauna-build/PostCard'
import { SaunaFooter } from '@/components/sauna-build/SaunaFooter'
import { FadeIn } from '@/components/shared/FadeIn'
import Link from 'next/link'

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
      limit: 6,
      depth: 1,
    })
    posts = result.docs
  } catch {
    // Database not connected
  }

  // Support both grouped (Phase 6) and flat (current) field structures
  const buildingHeading = settings?.buildingSection?.heading || 'One Board at a Time'
  const buildingContent = settings?.buildingSection?.content || settings?.buildingSectionText
  const communityHeading = settings?.communitySection?.heading || 'Building Community'
  const communityContent = settings?.communitySection?.content || settings?.communitySectionText
  const inspirationHeading = settings?.inspirationSection?.heading || 'Inspiration'
  const inspirationContent = settings?.inspirationSection?.content || settings?.inspirationSectionText
  const socialLinks = settings?.socialLinks

  return (
    <main className="min-h-screen bg-sauna-white text-sauna-charcoal">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd()) }}
      />
      <SaunaNav />
      <SaunaHero />

      {/* Section A: One Board at a Time */}
      <section className="bg-sauna-white py-16 md:py-24">
        <FadeIn>
          <div className="max-w-[700px] mx-auto px-6 text-center">
            <h2 className="font-sauna-display text-3xl font-light mb-8 text-sauna-charcoal">
              {buildingHeading}
            </h2>
            {buildingContent ? (
              <RichText content={buildingContent} site="sauna-build" />
            ) : (
              <p className="font-sans text-sauna-dark text-[1.05rem] leading-[1.85]">
                What started as a simple idea became something far greater. Follow along as we document every cut, every joint, and every lesson learned in this DIY sauna build journey.
              </p>
            )}
          </div>
        </FadeIn>
      </section>

      {/* Section B: Building Community */}
      <section className="bg-sauna-off-white py-16 md:py-24">
        <FadeIn>
          <div className="max-w-[700px] mx-auto px-6 text-center">
            <h2 className="font-sauna-display text-3xl font-light mb-8 text-sauna-charcoal">
              {communityHeading}
            </h2>
            {communityContent ? (
              <RichText content={communityContent} site="sauna-build" />
            ) : (
              <p className="font-sans text-sauna-dark text-[1.05rem] leading-[1.85]">
                This project is about more than wood and heat. It is about recovery, connection, and the people who share in this journey. We are building something together.
              </p>
            )}
          </div>
        </FadeIn>
      </section>

      {/* Section C: Inspiration */}
      <section className="bg-sauna-white py-16 md:py-24">
        <FadeIn>
          <div className="max-w-[700px] mx-auto px-6 text-center">
            <h2 className="font-sauna-display text-3xl font-light mb-8 text-sauna-charcoal">
              {inspirationHeading}
            </h2>
            {inspirationContent ? (
              <RichText content={inspirationContent} site="sauna-build" />
            ) : (
              <p className="font-sans text-sauna-dark text-[1.05rem] leading-[1.85]">
                Every great build starts with a spark. Explore the ideas, traditions, and moments of clarity that shaped the vision for this sauna.
              </p>
            )}
          </div>
        </FadeIn>
      </section>

      {/* Blog Preview — Horizontal scroll carousel */}
      <section className="bg-sauna-off-white py-16 md:py-24">
        <FadeIn>
          <div className="max-w-[1100px] mx-auto px-6">
            <p className="font-sans text-xs uppercase tracking-[0.15em] text-sauna-teal mb-2">
              FOLLOW THE JOURNEY
            </p>
            <h2 className="font-sauna-display text-3xl font-light mb-8 text-sauna-charcoal">
              Latest Posts
            </h2>
            {posts.length > 0 ? (
              <>
                <div
                  className="flex gap-5 overflow-x-auto pb-4 -mx-6 px-6"
                  style={{
                    scrollSnapType: 'x mandatory',
                    scrollbarWidth: 'none',
                    msOverflowStyle: 'none',
                  }}
                >
                  {posts.map((post: any) => (
                    <div
                      key={post.id}
                      className="flex-shrink-0 w-[320px]"
                      style={{ scrollSnapAlign: 'start' }}
                    >
                      <PostCard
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
                    </div>
                  ))}
                </div>
                <div className="mt-8 text-center">
                  <Link
                    href="/sauna-build/posts"
                    className="inline-block font-sans text-sm text-sauna-teal hover:text-sauna-teal-bright transition-colors"
                  >
                    View All Posts &rarr;
                  </Link>
                </div>
              </>
            ) : (
              <p className="font-sans text-sauna-medium-gray text-sm">
                Posts are on the way. Check back soon.
              </p>
            )}
          </div>
        </FadeIn>
      </section>

      <SaunaFooter socialLinks={socialLinks} />
    </main>
  )
}
