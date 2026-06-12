import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import { getPayloadClient } from '@/lib/payload'
import { generatePortfolioPostMetadata, portfolioPostingJsonLd } from '@/lib/metadata'
import { calculateReadingTime } from '@/lib/utils'
import { JournalNav } from '@/components/portfolio/journal/JournalNav'
import { JournalFooter } from '@/components/portfolio/journal/JournalFooter'
import { RichText } from '@/components/shared/RichText'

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

async function getEssayNumber(slug: string): Promise<{ number: string; total: number } | null> {
  try {
    const payload = await getPayloadClient()
    const result = await payload.find({
      collection: 'posts',
      where: {
        and: [{ site: { equals: 'portfolio' } }, { status: { equals: 'published' } }],
      },
      sort: '-publishedDate',
      limit: 100,
      depth: 0,
    })
    const idx = result.docs.findIndex((doc: any) => doc.slug === slug)
    if (idx === -1) return null
    return { number: `N.${String(idx + 1).padStart(2, '0')}`, total: result.docs.length }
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
        and: [{ site: { equals: 'portfolio' } }, { status: { equals: 'published' } }],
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
  if (!post) return { title: 'Post Not Found' }
  return generatePortfolioPostMetadata(post)
}

function formatRev(dateString: string | null | undefined): string | null {
  if (!dateString) return null
  const d = new Date(dateString)
  if (Number.isNaN(d.getTime())) return null
  return `REV ${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}`
}

export default async function PortfolioPostPage({ params }: PostPageProps) {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) notFound()

  const readingTime = post.content ? calculateReadingTime(post.content) : null
  const essayNumber = await getEssayNumber(slug)
  const rev = formatRev(post.publishedDate)
  const year = post.publishedDate ? new Date(post.publishedDate).getFullYear() : null

  return (
    <main className="min-h-screen bg-journal-paper text-journal-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(portfolioPostingJsonLd(post)) }}
      />
      <JournalNav />

      {/* Running header */}
      <div className="pt-14 border-b border-journal-line-strong bg-journal-bright">
        <div className="max-w-[1100px] mx-auto px-6 py-3 flex items-center justify-between font-mono text-[10px] tracking-[0.2em]">
          <Link
            href="/writing"
            className="text-journal-ink-faint hover:text-journal-rubric transition-colors duration-200"
          >
            <span className="text-journal-rubric font-medium">§04</span> THE WRITING
          </Link>
          <span className="text-journal-ink-faint">
            {essayNumber ? essayNumber.number : 'ESSAY'}
            {year ? ` · ${year}` : ''}
          </span>
        </div>
      </div>

      <article className="px-6 pt-16 md:pt-24 pb-20 md:pb-28">
        {/* Title block — centered, journal-article style */}
        <header className="max-w-[820px] mx-auto text-center opacity-0 animate-hero-fade-in" style={{ animationDelay: '0ms' }}>
          <h1 className="font-journal font-medium text-journal-ink leading-[1.12] tracking-[-0.015em] text-[clamp(32px,4.8vw,56px)]">
            {post.title}
          </h1>
          <p className="font-mono text-[10px] tracking-[0.3em] text-journal-ink-faint mt-6">
            K. KOCHAVER
            {readingTime ? ` · ${readingTime} MIN READ` : ''}
            {rev ? ` · ${rev}` : ''}
          </p>
        </header>

        {/* Abstract */}
        {post.excerpt ? (
          <div
            className="max-w-[680px] mx-auto mt-12 border border-journal-line-strong bg-journal-bright px-7 py-6 opacity-0 animate-hero-fade-in"
            style={{ animationDelay: '140ms' }}
          >
            <p className="font-mono text-[9px] tracking-[0.34em] text-journal-rubric mb-2.5">
              ABSTRACT
            </p>
            <p className="font-journal italic text-journal-ink-soft text-[1.05rem] md:text-lg leading-relaxed">
              {post.excerpt}
            </p>
          </div>
        ) : null}

        {/* Body */}
        <div
          className="max-w-[680px] mx-auto mt-12 md:mt-16 opacity-0 animate-hero-fade-in"
          style={{ animationDelay: '280ms' }}
        >
          <RichText content={post.content} site="journal" />
        </div>

        {/* End rule + back link */}
        <footer className="max-w-[680px] mx-auto mt-16 border-t border-journal-line pt-6 flex items-baseline justify-between gap-6">
          <span className="font-journal italic text-journal-ink-faint text-lg">⁂</span>
          <Link
            href="/writing"
            className="font-mono text-[10px] tracking-[0.16em] text-journal-ink-faint hover:text-journal-rubric transition-colors duration-200"
          >
            ← ALL ESSAYS
          </Link>
        </footer>
      </article>

      <JournalFooter />
    </main>
  )
}
