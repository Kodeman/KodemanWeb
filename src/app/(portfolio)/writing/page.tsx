import type { Metadata } from 'next'
import { generatePortfolioMetadata } from '@/lib/metadata'
import { Container } from '@/components/layout/Container'
import { Heading } from '@/components/ui/Heading'
import { BodyText } from '@/components/ui/BodyText'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { WritingList } from '@/components/blocks/WritingList'
import { getPayloadClient } from '@/lib/payload'
import { WritingFilters } from './WritingFilters'
import styles from './page.module.css'

export const metadata: Metadata = generatePortfolioMetadata({
  title: 'Writing',
})

const fallbackPosts = [
  {
    title: 'The hardest design decision had nothing to do with the model',
    slug: 'what-the-system-should-not-do',
    publishedDate: '2026-02-18',
    category: 'build',
    excerpt: "I've been building an AI system for my family — and the hardest design decision had nothing to do with the model or the prompt. It was deciding what the system should not do.",
  },
  {
    title: 'Most AI implementations fail for the same reason AV integrations did',
    slug: 'ai-fails-like-av',
    publishedDate: '2026-02-11',
    category: 'position',
    excerpt: "Nobody asked what the experience should feel like before choosing the tools. I spent a decade watching this pattern in conference rooms. Now I'm watching it happen with AI.",
  },
  {
    title: 'At Jydo, we built an interoperability layer an entire industry assumed existed',
    slug: 'jydo-interoperability',
    publishedDate: '2026-02-03',
    category: 'reflection',
    excerpt: "It didn't. That gap taught me something I keep coming back to: the most valuable thing you can build is the thing everyone assumes is already there.",
  },
  {
    title: 'The gap between "AI-powered" and actually useful',
    slug: 'ai-powered-vs-useful',
    publishedDate: '2026-01-27',
    category: 'observation',
    excerpt: "I keep seeing the same pattern: a company buys three AI tools, none of them talk to each other, and six months later the team is doing everything manually.",
  },
  {
    title: 'What my kids taught me about AI adoption',
    slug: 'kids-ai-adoption',
    publishedDate: '2026-01-20',
    category: 'observation',
    excerpt: "They don't care about the technology. They care about whether it made their morning easier. That's the bar every implementation should clear.",
  },
  {
    title: 'Building Patina: why another AI tool exists',
    slug: 'building-patina',
    publishedDate: '2026-01-14',
    category: 'build',
    excerpt: "The honest answer: because the tools I wanted didn't exist. The longer answer involves a decade of building interoperability layers and a conviction that integration matters more than intelligence.",
  },
  {
    title: 'Vision before tools — a principle worth protecting',
    slug: 'vision-before-tools',
    publishedDate: '2026-01-06',
    category: 'position',
    excerpt: "The market wants you to pick the model first. The model is the last thing that matters. Start with what the experience should feel like.",
  },
  {
    title: 'The Blacktee lesson: your internal tool is someone else\'s product',
    slug: 'blacktee-lesson',
    publishedDate: '2025-12-30',
    category: 'reflection',
    excerpt: 'We built tools to simplify our own delivery. It took a client saying "can we just use your system?" to realize what we actually had.',
  },
]

export default async function WritingPage() {
  let posts = fallbackPosts

  try {
    const payload = await getPayloadClient()
    const postsData = await payload.find({
      collection: 'posts',
      where: {
        and: [
          { site: { equals: 'portfolio' } },
          { status: { equals: 'published' } },
        ],
      },
      sort: '-publishedDate',
      limit: 50,
    })
    if (postsData.docs.length > 0) {
      posts = postsData.docs.map((doc: any) => ({
        title: doc.title || '',
        slug: doc.slug || '',
        publishedDate: doc.publishedDate || '',
        category: doc.category || '',
        excerpt: doc.excerpt || '',
      }))
    }
  } catch {
    // Database not connected — use fallback data
  }

  return (
    <>
      <Container as="section" className={styles.hero}>
        <SectionLabel text="Writing" />
        <Heading size="lg" className={styles.heading}>
          Thinking out loud <em>about integration.</em>
        </Heading>
        <div className={styles.subtitle}>
          <BodyText size="md">
            Essays, observations, and build notes on the work of making technology serve people.
          </BodyText>
        </div>
      </Container>

      <Container className={styles.list}>
        <WritingFilters>
          <WritingList posts={posts} variant="full" />
        </WritingFilters>
      </Container>
    </>
  )
}
