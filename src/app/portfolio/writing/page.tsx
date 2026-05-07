import type { Metadata } from 'next'
import { getPayloadClient } from '@/lib/payload'
import { generatePortfolioMetadata } from '@/lib/metadata'
import { PortfolioNav } from '@/components/portfolio/PortfolioNav'
import { PortfolioFooter } from '@/components/portfolio/PortfolioFooter'
import { WritingLink } from '@/components/portfolio/WritingLink'
import { FadeIn } from '@/components/shared/FadeIn'

export const metadata: Metadata = generatePortfolioMetadata({
  title: 'Writing',
  description:
    'Thinking out loud about AI integration, systems thinking, and building with intention.',
  alternates: { canonical: '/writing' },
})

interface WritingItem {
  source: string
  title: string
  excerpt: string
  href: string
  publishedDate?: string | null
}

const fallbackPosts: WritingItem[] = [
  {
    source: 'The Sauna Build',
    title: 'The Journey Behind The Sauna Build',
    excerpt:
      'Six months sober. If you’d told me a year ago that I would be sitting here, reflecting on this milestone, I probably wouldn’t have believed you.',
    href: 'https://thesaunabuild.com/posts/the-journey-behind-the-sauna-build',
  },
  {
    source: 'The Sauna Build',
    title: 'Don’t do it alone.',
    excerpt:
      'Recovery isn’t just about quitting something, it’s about building something better in its place.',
    href: 'https://thesaunabuild.com/posts/dont-do-it-alone',
  },
  {
    source: 'The Sauna Build',
    title: 'Setbacks: Crafting a better path forward.',
    excerpt:
      'The initial momentum was exhilarating. Then came the zoning permit denial.',
    href: 'https://thesaunabuild.com/posts/setbacks-crafting-a-better-path-forward',
  },
]

export default async function WritingIndexPage() {
  let posts: WritingItem[] = fallbackPosts

  try {
    const payload = await getPayloadClient()
    const data = await payload.find({
      collection: 'posts',
      where: {
        and: [
          { status: { equals: 'published' } },
          {
            or: [
              { site: { equals: 'portfolio' } },
              { featured: { equals: true } },
            ],
          },
        ],
      },
      sort: '-publishedDate',
      limit: 50,
    })

    if (data.docs.length > 0) {
      posts = data.docs.map((doc: any) => ({
        source: doc.site === 'sauna-build' ? 'The Sauna Build' : 'LinkedIn',
        title: doc.title || '',
        excerpt: doc.excerpt || '',
        href:
          doc.site === 'sauna-build'
            ? `https://thesaunabuild.com/posts/${doc.slug}`
            : doc.slug
              ? `/portfolio/${doc.slug}`
              : '#',
        publishedDate: doc.publishedDate,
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
            Writing
          </span>
          <h1 className="font-instrument text-[2.8rem] md:text-[3.5rem] tracking-[-0.02em] leading-tight">
            Thinking out loud.
          </h1>
          <p className="font-sans font-light text-portfolio-text-dimmed text-base md:text-lg mt-4 max-w-2xl leading-relaxed">
            Notes on AI integration, systems thinking, and what it takes to build something
            that lasts. Most of what I publish lives at thesaunabuild.com or on LinkedIn.
          </p>
        </div>
      </section>

      <FadeIn>
        <section className="bg-portfolio-bg py-16 md:py-24 px-6">
          <div className="max-w-[900px] mx-auto">
            {posts.length === 0 ? (
              <p className="font-sans text-portfolio-text-muted">
                Nothing published yet.
              </p>
            ) : (
              <div>
                {posts.map((post) => (
                  <WritingLink
                    key={`${post.source}-${post.title}`}
                    source={post.source}
                    title={post.title}
                    excerpt={post.excerpt}
                    href={post.href}
                  />
                ))}
              </div>
            )}
          </div>
        </section>
      </FadeIn>

      <PortfolioFooter />
    </main>
  )
}
