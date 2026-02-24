import { notFound } from 'next/navigation'
import Link from 'next/link'
import type { Metadata } from 'next'
import { ProseContainer } from '@/components/layout/ProseContainer'
import { ArticleBody } from '@/components/blocks/ArticleBody'
import { RichText } from '@/components/shared/RichText'
import { generatePortfolioArticleMetadata, articleJsonLd } from '@/lib/metadata'
import { getPayloadClient } from '@/lib/payload'
import styles from './page.module.css'

// Fallback article for when DB is not available
const fallbackArticle = {
  title: 'The hardest design decision had nothing to do with the model',
  slug: 'what-the-system-should-not-do',
  publishedDate: '2026-02-18',
  category: 'build',
  excerpt: "I've been building an AI system for my family — and the hardest design decision had nothing to do with the model or the prompt. It was deciding what the system should not do.",
  content: null as any,
}

const categoryLabels: Record<string, string> = {
  observation: 'Observation',
  position: 'Position',
  reflection: 'Reflection',
  build: 'Build Update',
}

function formatDate(dateStr: string) {
  const d = new Date(dateStr)
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
}

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  try {
    const payload = await getPayloadClient()
    const result = await payload.find({
      collection: 'posts',
      where: { slug: { equals: slug } },
      limit: 1,
    })
    const post = result.docs[0]
    if (post) {
      return generatePortfolioArticleMetadata({
        title: post.title,
        excerpt: post.excerpt as string | null,
        publishedDate: post.publishedDate as string,
        slug: post.slug,
      })
    }
  } catch {
    // fallback
  }
  return generatePortfolioArticleMetadata(fallbackArticle)
}

export async function generateStaticParams() {
  try {
    const payload = await getPayloadClient()
    const posts = await payload.find({
      collection: 'posts',
      where: {
        and: [
          { site: { equals: 'portfolio' } },
          { status: { equals: 'published' } },
        ],
      },
      limit: 100,
    })
    return posts.docs.map((post: any) => ({ slug: post.slug }))
  } catch {
    return []
  }
}

export const revalidate = 60

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params
  let post: any = null
  let prevPost: any = null
  let nextPost: any = null

  try {
    const payload = await getPayloadClient()
    const result = await payload.find({
      collection: 'posts',
      where: { slug: { equals: slug } },
      limit: 1,
    })
    post = result.docs[0]

    if (post) {
      // Get prev/next posts
      const [prevResult, nextResult] = await Promise.all([
        payload.find({
          collection: 'posts',
          where: {
            and: [
              { site: { equals: 'portfolio' } },
              { status: { equals: 'published' } },
              { publishedDate: { greater_than: post.publishedDate } },
            ],
          },
          sort: 'publishedDate',
          limit: 1,
        }),
        payload.find({
          collection: 'posts',
          where: {
            and: [
              { site: { equals: 'portfolio' } },
              { status: { equals: 'published' } },
              { publishedDate: { less_than: post.publishedDate } },
            ],
          },
          sort: '-publishedDate',
          limit: 1,
        }),
      ])
      prevPost = prevResult.docs[0] || null
      nextPost = nextResult.docs[0] || null
    }
  } catch {
    // Database not connected — use fallback for matching slug
    if (slug === fallbackArticle.slug) {
      post = fallbackArticle
    }
  }

  if (!post) {
    notFound()
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleJsonLd({
            title: post.title,
            excerpt: post.excerpt,
            publishedDate: post.publishedDate,
            slug: post.slug,
          })),
        }}
      />

      <ProseContainer className={styles.header}>
        <div className={styles.breadcrumb}>
          <Link href="/writing">Writing</Link>
          <span className={styles.breadcrumbSep}>/</span>
          <span className={styles.breadcrumbActive}>
            {categoryLabels[post.category] || post.category}
          </span>
        </div>
        <div className={styles.date}>{formatDate(post.publishedDate)}</div>
        <h1 className={styles.title}>{post.title}</h1>
      </ProseContainer>

      <ProseContainer>
        <ArticleBody>
          {post.content ? (
            <RichText content={post.content} site="portfolio" />
          ) : (
            <p>{post.excerpt}</p>
          )}
        </ArticleBody>
      </ProseContainer>

      <ProseContainer>
        <nav className={styles.articleNav}>
          <div className={styles.navItem}>
            {prevPost && (
              <>
                <div className={styles.navLabel}>Previous</div>
                <Link href={`/writing/${prevPost.slug}`} className={styles.navTitle}>
                  {prevPost.title}
                </Link>
              </>
            )}
          </div>
          <div className={`${styles.navItem} ${styles.navRight}`}>
            {nextPost && (
              <>
                <div className={styles.navLabel}>Next</div>
                <Link href={`/writing/${nextPost.slug}`} className={styles.navTitle}>
                  {nextPost.title}
                </Link>
              </>
            )}
          </div>
        </nav>
      </ProseContainer>
    </>
  )
}
