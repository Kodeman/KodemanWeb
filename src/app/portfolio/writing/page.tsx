import type { Metadata } from 'next'
import Link from 'next/link'
import { getPayloadClient } from '@/lib/payload'
import { generatePortfolioMetadata } from '@/lib/metadata'
import { JournalNav } from '@/components/portfolio/journal/JournalNav'
import { JournalFooter } from '@/components/portfolio/journal/JournalFooter'
import { SectionHead } from '@/components/portfolio/journal/SectionHead'

export const metadata: Metadata = generatePortfolioMetadata({
  title: 'The Writing',
  description:
    'The thesis, argued in public — working papers on AI adoption and the discipline of integration.',
  alternates: { canonical: '/writing' },
})

interface WritingItem {
  title: string
  excerpt: string
  href: string
  source: string
  year: string | null
}

const fallbackPosts: WritingItem[] = [
  {
    title: 'On Artificial Integration: Why the Hardest Part of AI Isn’t the AI',
    excerpt:
      'The phrase landed at my kitchen table: artificial integration, not artificial intelligence. The discipline of designing workflows where AI reduces cognitive friction instead of adding to it.',
    href: '#',
    source: 'LinkedIn',
    year: null,
  },
  {
    title: 'Artificial Integration',
    excerpt: 'The working thesis, in its first public form.',
    href: '#',
    source: 'LinkedIn',
    year: null,
  },
]

export default async function WritingIndexPage() {
  let posts: WritingItem[] = fallbackPosts

  try {
    const payload = await getPayloadClient()
    const data = await payload.find({
      collection: 'posts',
      where: {
        and: [{ site: { equals: 'portfolio' } }, { status: { equals: 'published' } }],
      },
      sort: '-publishedDate',
      limit: 50,
    })
    if (data.docs.length > 0) {
      posts = data.docs.map((doc: any) => ({
        title: doc.title || '',
        excerpt: doc.excerpt || '',
        href: doc.slug ? `/writing/${doc.slug}` : '#',
        source: 'LinkedIn',
        year: doc.publishedDate ? String(new Date(doc.publishedDate).getFullYear()) : null,
      }))
    }
  } catch {
    // Database not connected — fall back silently
  }

  return (
    <main className="min-h-screen bg-journal-paper text-journal-ink">
      <JournalNav />

      <div className="pt-14 border-b border-journal-line">
        <div className="max-w-[1100px] mx-auto px-6 py-3 flex items-center justify-between font-mono text-[10px] tracking-[0.18em] text-journal-ink-soft">
          <span>
            THE JOURNAL OF <span className="text-journal-ink font-medium">ARTIFICIAL INTEGRATION</span>
          </span>
          <span className="text-journal-ink-faint">REV 2026.06</span>
        </div>
      </div>

      <section className="max-w-[1100px] mx-auto px-6 pt-16 md:pt-24 pb-20 md:pb-28">
        <div className="opacity-0 animate-hero-fade-in" style={{ animationDelay: '0ms' }}>
          <SectionHead id="§04" title="The Writing" note="Essays & notes" />
          <p className="font-journal-sans text-journal-ink-soft max-w-[620px] text-base leading-relaxed mb-14">
            The thesis, argued in public. Working papers on AI adoption and the discipline of
            integration — abstracts first, because that&apos;s how busy people read.
          </p>
        </div>

        <div
          className="border-t border-journal-line-strong opacity-0 animate-hero-fade-in"
          style={{ animationDelay: '160ms' }}
        >
          {posts.map((post, i) => (
            <Link
              key={post.href + post.title}
              href={post.href}
              className="grid grid-cols-[44px_1fr] md:grid-cols-[64px_1fr_120px] items-baseline gap-x-4 md:gap-x-6 gap-y-1 py-7 border-b border-journal-line transition-colors duration-200 hover:bg-journal-rubric/[0.05] group"
            >
              <span className="font-mono text-[11px] text-journal-rubric pt-1">
                N.{String(i + 1).padStart(2, '0')}
              </span>
              <div>
                <h2 className="font-journal font-medium text-journal-ink text-xl md:text-[24px] leading-snug group-hover:text-journal-rubric transition-colors duration-200">
                  {post.title}
                </h2>
                {post.excerpt ? (
                  <p className="font-journal-sans text-journal-ink-soft text-[14.5px] leading-relaxed mt-2 max-w-[640px]">
                    {post.excerpt}
                  </p>
                ) : null}
              </div>
              <span className="col-start-2 md:col-start-3 md:text-right font-mono text-[9.5px] tracking-[0.16em] text-journal-ink-faint uppercase">
                {post.source}
                {post.year ? ` · ${post.year}` : ''}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <JournalFooter />
    </main>
  )
}
