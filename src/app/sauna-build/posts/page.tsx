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
      depth: 2,
    })
    posts = result.docs
  } catch {
    // Database not connected
  }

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
      <div className="bg-sauna-white flex-1 pt-20">
        <div className="max-w-[960px] mx-auto px-6 pb-16">
          <h1 className="font-sauna-display text-4xl font-light mb-2 text-sauna-charcoal">
            The Journey
          </h1>
          <p className="font-sans text-sauna-dark mb-8">
            Stories from the build, recovery insights, and design decisions.
          </p>
          <CategoryFilter activeCategory={category} />
          {filteredPosts.length > 0 ? (
            <div className="flex flex-col divide-y divide-sauna-light-gray">
              {filteredPosts.map((post: any) => {
                const author = typeof post.author === 'object' ? post.author : null
                return (
                  <div key={post.id} className="py-6 first:pt-0 last:pb-0">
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
                          ? calculateReadingTime(JSON.stringify(post.content))
                          : undefined
                      }
                      featuredImageUrl={
                        typeof post.featuredImage === 'object'
                          ? post.featuredImage?.url
                          : undefined
                      }
                      authorName={author?.name}
                      authorAvatarUrl={
                        typeof author?.avatar === 'object'
                          ? author.avatar?.url
                          : undefined
                      }
                      likeCount={post.likeCount}
                      variant="horizontal"
                    />
                  </div>
                )
              })}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="font-sans text-sauna-medium-gray">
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
