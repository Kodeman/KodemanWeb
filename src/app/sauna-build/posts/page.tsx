import { getPayloadClient } from '@/lib/payload'
import { generateSaunaMetadata } from '@/lib/metadata'
import { formatDate, calculateReadingTime } from '@/lib/utils'
import { SaunaNav } from '@/components/sauna-build/SaunaNav'
import { PostCard } from '@/components/sauna-build/PostCard'
import { CategoryFilter } from '@/components/sauna-build/CategoryFilter'
import { SaunaFooter } from '@/components/sauna-build/SaunaFooter'

export const metadata = generateSaunaMetadata({
  title: 'Blog',
  description: 'Stories of recovery, sauna design insights, and build progress. One board at a time.',
  alternates: { canonical: '/posts' },
})

interface PostsPageProps {
  searchParams: Promise<{ category?: string }>
}

export default async function SaunaBuildPostsPage({ searchParams }: PostsPageProps) {
  const { category } = await searchParams
  let posts: any[] = []
  let settings: any = null

  try {
    const payload = await getPayloadClient()

    try {
      settings = await payload.findGlobal({ slug: 'sauna-build-settings' })
    } catch {
      // Settings not available
    }

    const whereConditions: any[] = [
      { site: { equals: 'sauna-build' } },
      { status: { equals: 'published' } },
    ]

    const result = await payload.find({
      collection: 'posts',
      where: { and: whereConditions },
      sort: '-publishedDate',
      depth: 1,
    })
    posts = result.docs
  } catch {
    // Database not connected - render with fallback data
  }

  // Filter by category client-side if category param is present
  const filteredPosts = category
    ? posts.filter((post: any) => {
        const catSlug =
          typeof post.category === 'object' ? post.category?.slug : null
        return catSlug === category
      })
    : posts

  return (
    <main className="min-h-screen flex flex-col">
      <SaunaNav />
      <div className="bg-sauna-bg flex-1">
        <div className="max-w-[960px] mx-auto px-6 pt-12 pb-16">
          <h1 className="font-dm-serif text-4xl mb-2">The Journey</h1>
          <p className="font-sans text-sauna-text-secondary mb-8">
            Stories from the build, recovery insights, and design decisions.
          </p>
          <CategoryFilter activeCategory={category} />
          {filteredPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredPosts.map((post: any) => (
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
                      ? calculateReadingTime(JSON.stringify(post.content))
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
            <div className="text-center py-16">
              <p className="font-sans text-sauna-text-muted">
                {category
                  ? `No posts found in this category yet.`
                  : `No posts published yet. Check back soon.`}
              </p>
            </div>
          )}
        </div>
      </div>
      <SaunaFooter socialLinks={settings?.socialLinks} />
    </main>
  )
}
