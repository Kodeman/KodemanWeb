import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import { getPayloadClient } from '@/lib/payload'
import {
  generatePortfolioPostMetadata,
  portfolioPostingJsonLd,
} from '@/lib/metadata'
import { formatDate, calculateReadingTime } from '@/lib/utils'
import { PortfolioNav } from '@/components/portfolio/PortfolioNav'
import { PortfolioFooter } from '@/components/portfolio/PortfolioFooter'
import { RichText } from '@/components/shared/RichText'
import { FadeIn } from '@/components/shared/FadeIn'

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
          { site: { equals: 'portfolio' } },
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

export async function generateStaticParams() {
  try {
    const payload = await getPayloadClient()
    const result = await payload.find({
      collection: 'posts',
      where: {
        and: [
          { site: { equals: 'portfolio' } },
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

  return generatePortfolioPostMetadata(post)
}

export default async function PortfolioPostPage({ params }: PostPageProps) {
  const { slug } = await params
  const post = await getPost(slug)

  if (!post) {
    notFound()
  }

  const readingTime = post.content ? calculateReadingTime(post.content) : null

  return (
    <main className="min-h-screen bg-portfolio-bg text-portfolio-text">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(portfolioPostingJsonLd(post)) }}
      />
      <PortfolioNav />

      <article>
        <section className="bg-portfolio-dark text-portfolio-text-on-dark px-6 pt-32 pb-16 md:pt-40 md:pb-20">
          <div className="max-w-[720px] mx-auto">
            <Link
              href="/writing"
              className="inline-block font-mono text-[0.62rem] uppercase tracking-[0.15em] text-portfolio-accent mb-6 hover:underline underline-offset-4"
            >
              ← Writing
            </Link>
            <h1 className="font-instrument text-[2.4rem] md:text-[3.2rem] tracking-[-0.02em] leading-[1.05]">
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center gap-3 mt-6 font-sans text-sm text-portfolio-text-dimmed">
              {post.publishedDate && <span>{formatDate(post.publishedDate)}</span>}
              {readingTime && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{readingTime} min read</span>
                </>
              )}
            </div>
          </div>
        </section>

        <FadeIn>
          <section className="bg-portfolio-bg py-16 md:py-24 px-6">
            <div className="max-w-[720px] mx-auto">
              <RichText content={post.content} site="portfolio" />
            </div>
          </section>
        </FadeIn>
      </article>

      <PortfolioFooter />
    </main>
  )
}
