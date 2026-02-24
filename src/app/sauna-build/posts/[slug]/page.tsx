import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Image from 'next/image'
import { getPayloadClient } from '@/lib/payload'
import { generatePostMetadata, blogPostingJsonLd } from '@/lib/metadata'
import { formatDate, calculateReadingTime } from '@/lib/utils'
import { SaunaNav } from '@/components/sauna-build/SaunaNav'
import { PostBody } from '@/components/sauna-build/PostBody'
import { PostCard } from '@/components/sauna-build/PostCard'
import { SaunaFooter } from '@/components/sauna-build/SaunaFooter'
import { LikeButton } from '@/components/sauna-build/LikeButton'
import { CommentSection } from '@/components/sauna-build/CommentSection'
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
      <article className="bg-sauna-white flex-1 pt-20">
        <div className="max-w-[680px] mx-auto px-6 py-12">
          {/* Category breadcrumb */}
          {category && (
            <Link
              href={`/sauna-build/categories/${category.slug}`}
              className="inline-block text-sauna-teal font-sans text-xs uppercase tracking-wider mb-4 hover:text-sauna-teal-bright transition-colors"
            >
              {category.name}
            </Link>
          )}

          <h1 className="font-sauna-display text-[2.5rem] md:text-[3rem] font-light leading-tight mb-6 text-sauna-charcoal">
            {post.title}
          </h1>

          {/* Author row */}
          <div className="flex items-center gap-3 mb-12">
            {author && typeof author.avatar === 'object' && author.avatar?.url && (
              <Image
                src={author.avatar.url}
                alt={author.name || ''}
                width={40}
                height={40}
                className="rounded-full"
              />
            )}
            <div className="flex flex-wrap items-center gap-3 font-sans text-sm text-sauna-medium-gray">
              {author?.name && <span>{author.name}</span>}
              {post.publishedDate && (
                <>
                  <span className="text-sauna-light-gray">|</span>
                  <span>{formatDate(post.publishedDate)}</span>
                </>
              )}
              {readingTime && (
                <>
                  <span className="text-sauna-light-gray">|</span>
                  <span>{readingTime} min read</span>
                </>
              )}
            </div>
          </div>

          <PostBody content={post.content} />

          {/* Like Button */}
          <div className="mt-12 mb-8">
            <LikeButton slug={post.slug} initialCount={post.likeCount || 0} />
          </div>

          {/* Share Your Story CTA */}
          <div className="border-t border-sauna-light-gray pt-12 mt-8 text-center">
            <h3 className="font-sauna-display text-2xl font-light mb-3 text-sauna-charcoal">
              Share Your Story
            </h3>
            <p className="font-sans text-sm text-sauna-dark mb-6">
              Have a sauna build, recovery journey, or design idea? We would love to hear from you.
            </p>
            <Link
              href="/sauna-build/connect"
              className="inline-block bg-sauna-teal text-white px-6 py-2.5 rounded-full font-sans text-sm hover:bg-sauna-teal-bright transition-colors"
            >
              Connect With Us
            </Link>
          </div>

          {/* Comments */}
          <div className="mt-16">
            <CommentSection postSlug={post.slug} />
          </div>
        </div>

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <section className="bg-sauna-off-white py-16">
            <div className="max-w-[960px] mx-auto px-6">
              <p className="font-sans text-xs uppercase tracking-[0.15em] text-sauna-teal mb-2">
                KEEP READING
              </p>
              <h2 className="font-sauna-display text-2xl font-light mb-8 text-sauna-charcoal">
                Related Posts
              </h2>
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
