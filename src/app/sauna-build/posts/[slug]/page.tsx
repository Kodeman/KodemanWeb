import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { getPayloadClient } from '@/lib/payload'
import { generatePostMetadata, blogPostingJsonLd } from '@/lib/metadata'
import { formatDate, calculateReadingTime } from '@/lib/utils'
import { SaunaNav } from '@/components/sauna-build/SaunaNav'
import { PostBody } from '@/components/sauna-build/PostBody'
import { PostCard } from '@/components/sauna-build/PostCard'
import { SaunaFooter } from '@/components/sauna-build/SaunaFooter'
import Link from 'next/link'

interface PostPageProps {
  params: Promise<{ slug: string }>
}

async function getPost(slug: string) {
  try {
    const payload = await getPayloadClient()
    const result = await payload.find({
      collection: 'posts',
      where: {
        and: [
          { slug: { equals: slug } },
          { site: { equals: 'sauna-build' } },
          { status: { equals: 'published' } },
        ],
      },
      depth: 2,
      limit: 1,
    })
    return result.docs[0] || null
  } catch {
    return null
  }
}

async function getRelatedPosts(categoryId: string | number, excludeId: string | number) {
  try {
    const payload = await getPayloadClient()
    const result = await payload.find({
      collection: 'posts',
      where: {
        and: [
          { site: { equals: 'sauna-build' } },
          { status: { equals: 'published' } },
          { category: { equals: categoryId } },
          { id: { not_equals: excludeId } },
        ],
      },
      sort: '-publishedDate',
      limit: 3,
      depth: 1,
    })
    return result.docs
  } catch {
    return []
  }
}

export async function generateStaticParams() {
  try {
    const payload = await getPayloadClient()
    const result = await payload.find({
      collection: 'posts',
      where: {
        and: [
          { site: { equals: 'sauna-build' } },
          { status: { equals: 'published' } },
        ],
      },
      limit: 100,
      depth: 0,
    })
    return result.docs.map((post: any) => ({ slug: post.slug }))
  } catch {
    return []
  }
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { slug } = await params
  const post = await getPost(slug)

  if (!post) {
    return { title: 'Post Not Found' }
  }

  return generatePostMetadata(post)
}

export default async function SaunaBuildPostPage({ params }: PostPageProps) {
  const { slug } = await params
  const post = await getPost(slug)

  if (!post) {
    notFound()
  }

  const category = typeof post.category === 'object' ? post.category : null
  const categoryId = category?.id
  const relatedPosts = categoryId ? await getRelatedPosts(categoryId, post.id) : []
  const author = typeof post.author === 'object' ? post.author : null

  const readingTime = post.content
    ? calculateReadingTime(JSON.stringify(post.content))
    : null

  const categoryColors: Record<string, string> = {
    recovery: 'bg-sauna-recovery',
    design: 'bg-sauna-design',
    sauna: 'bg-sauna-category-sauna',
  }

  const badgeColor = category?.slug
    ? categoryColors[category.slug.toLowerCase()] || 'bg-sauna-category-sauna'
    : 'bg-sauna-category-sauna'

  let settings: any = null
  try {
    const payload = await getPayloadClient()
    settings = await payload.findGlobal({ slug: 'sauna-build-settings' })
  } catch {
    // Settings not available
  }

  return (
    <main className="min-h-screen flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingJsonLd(post)) }}
      />
      <SaunaNav />
      <article className="bg-sauna-bg flex-1">
        <div className="max-w-[720px] mx-auto px-6 py-12">
          <h1 className="font-dm-serif text-[2.5rem] md:text-[3rem] leading-tight mb-4 text-sauna-text">
            {post.title}
          </h1>

          <div className="flex flex-wrap gap-4 items-center font-mono text-[0.7rem] text-sauna-text-muted mb-12">
            {author?.name && <span>{author.name}</span>}
            {post.publishedDate && <span>{formatDate(post.publishedDate)}</span>}
            {category && (
              <span
                className={`text-white px-2.5 py-0.5 rounded text-[0.65rem] uppercase ${badgeColor}`}
              >
                {category.name}
              </span>
            )}
            {readingTime && <span>{readingTime} min read</span>}
          </div>

          <PostBody content={post.content} />

          {/* Share Your Story CTA */}
          <div className="border-t border-sauna-border pt-12 mt-16 text-center">
            <h3 className="font-dm-serif text-2xl mb-3 text-sauna-text">
              Share Your Story
            </h3>
            <p className="font-sans text-sm text-sauna-text-secondary mb-6">
              Have a sauna build, recovery journey, or design idea? We would love to hear from you.
            </p>
            <Link
              href="/sauna-build/community"
              className="inline-block bg-sauna-accent text-white px-6 py-2.5 rounded font-mono text-xs uppercase tracking-wider hover:bg-sauna-accent-hover transition-colors"
            >
              Connect With Us
            </Link>
          </div>
        </div>

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <section className="bg-white py-16">
            <div className="max-w-[960px] mx-auto px-6">
              <h3 className="font-mono text-[0.7rem] uppercase tracking-[0.15em] text-sauna-accent mb-2">
                KEEP READING
              </h3>
              <h2 className="font-dm-serif text-2xl mb-8">Related Posts</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {relatedPosts.map((related: any) => (
                  <PostCard
                    key={related.id}
                    title={related.title}
                    slug={related.slug}
                    excerpt={related.excerpt}
                    categoryName={
                      typeof related.category === 'object'
                        ? related.category?.name
                        : undefined
                    }
                    categorySlug={
                      typeof related.category === 'object'
                        ? related.category?.slug
                        : undefined
                    }
                    publishedDate={
                      related.publishedDate
                        ? formatDate(related.publishedDate)
                        : undefined
                    }
                    readingTime={
                      related.content
                        ? calculateReadingTime(JSON.stringify(related.content))
                        : undefined
                    }
                    featuredImageUrl={
                      typeof related.featuredImage === 'object'
                        ? related.featuredImage?.url
                        : undefined
                    }
                  />
                ))}
              </div>
            </div>
          </section>
        )}
      </article>
      <SaunaFooter socialLinks={settings?.socialLinks} />
    </main>
  )
}
