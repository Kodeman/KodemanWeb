import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { getPayloadClient } from '@/lib/payload'
import { generateSaunaMetadata } from '@/lib/metadata'
import { formatDate, calculateReadingTime } from '@/lib/utils'
import { SaunaNav } from '@/components/sauna-build/SaunaNav'
import { PostCard } from '@/components/sauna-build/PostCard'
import { SaunaFooter } from '@/components/sauna-build/SaunaFooter'

interface CategoryPageProps {
  params: Promise<{ slug: string }>
}

async function getCategory(slug: string) {
  try {
    const payload = await getPayloadClient()
    const result = await payload.find({
      collection: 'categories',
      where: { slug: { equals: slug } },
      limit: 1,
    })
    return result.docs[0] || null
  } catch {
    return null
  }
}

async function getCategoryPosts(categoryId: string | number) {
  try {
    const payload = await getPayloadClient()
    const result = await payload.find({
      collection: 'posts',
      where: {
        and: [
          { site: { equals: 'sauna-build' } },
          { status: { equals: 'published' } },
          { category: { equals: categoryId } },
        ],
      },
      sort: '-publishedDate',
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
      collection: 'categories',
      limit: 100,
      depth: 0,
    })
    return result.docs.map((cat: any) => ({ slug: cat.slug }))
  } catch {
    return []
  }
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params
  const category = await getCategory(slug)

  if (!category) {
    return { title: 'Category Not Found' }
  }

  return generateSaunaMetadata({
    title: category.name,
    description: category.description || `Posts about ${category.name} from The Sauna Build.`,
    alternates: { canonical: `/categories/${category.slug}` },
  })
}

export default async function SaunaBuildCategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params
  const category = await getCategory(slug)

  if (!category) {
    notFound()
  }

  const posts = await getCategoryPosts(category.id)

  let settings: any = null
  try {
    const payload = await getPayloadClient()
    settings = await payload.findGlobal({ slug: 'sauna-build-settings' })
  } catch {
    // Settings not available
  }

  return (
    <main className="min-h-screen flex flex-col">
      <SaunaNav />
      <div className="bg-sauna-white flex-1 pt-20">
        <div className="max-w-[960px] mx-auto px-6 pb-16">
          <h1 className="font-sauna-display text-4xl font-light mb-2 text-sauna-charcoal">
            {category.name}
          </h1>
          {category.description && (
            <p className="font-sans text-sauna-dark mb-8">
              {category.description}
            </p>
          )}

          {posts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
              {posts.map((post: any) => (
                <PostCard
                  key={post.id}
                  title={post.title}
                  slug={post.slug}
                  excerpt={post.excerpt}
                  categoryName={category.name}
                  categorySlug={category.slug}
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
              <p className="font-sans text-sauna-medium-gray">
                No posts in this category yet. Check back soon.
              </p>
            </div>
          )}
        </div>
      </div>
      <SaunaFooter socialLinks={settings?.socialLinks} />
    </main>
  )
}
