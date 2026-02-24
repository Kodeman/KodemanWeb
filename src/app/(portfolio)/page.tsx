import Link from 'next/link'
import { Container } from '@/components/layout/Container'
import { Heading } from '@/components/ui/Heading'
import { BodyText } from '@/components/ui/BodyText'
import { Kicker } from '@/components/ui/Kicker'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { TextLink } from '@/components/ui/TextLink'
import { DataStrip } from '@/components/ui/DataStrip'
import { RevealOnScroll } from '@/components/ui/RevealOnScroll'
import { WritingList } from '@/components/blocks/WritingList'
import { WorkCard } from '@/components/blocks/WorkCard'
import { personJsonLd } from '@/lib/metadata'
import { getPayloadClient } from '@/lib/payload'
import styles from './page.module.css'

const fallbackPosts = [
  {
    title: 'The hardest design decision had nothing to do with the model',
    slug: 'what-the-system-should-not-do',
    publishedDate: '2026-02-18',
    category: 'build',
    excerpt: '',
  },
  {
    title: 'Most AI implementations fail for the same reason AV integrations did',
    slug: 'ai-fails-like-av',
    publishedDate: '2026-02-11',
    category: 'position',
    excerpt: '',
  },
  {
    title: 'At Jydo, we built an interoperability layer an entire industry assumed existed',
    slug: 'jydo-interoperability',
    publishedDate: '2026-02-03',
    category: 'reflection',
    excerpt: '',
  },
  {
    title: 'The gap between "AI-powered" and actually useful',
    slug: 'ai-powered-vs-useful',
    publishedDate: '2026-01-27',
    category: 'observation',
    excerpt: '',
  },
]

export default async function HomePage() {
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
      limit: 4,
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd()) }}
      />

      {/* Hero */}
      <Container as="section" className={styles.hero}>
        <Kicker text="Builder · Integrator · Architect" />
        <Heading size="xl" className={styles.heroHeading}>
          I&rsquo;ve spent fifteen years making <em>complex systems</em> feel simple.
        </Heading>
        <div className={styles.heroBody}>
          <BodyText size="lg">
            From enterprise AV infrastructure to AI agents for my own family — the work has always been the same. See the whole system. Find where the friction lives. Build something that serves the people using it. Then disappear.
          </BodyText>
        </div>
        <div className={styles.heroLinks}>
          <TextLink href="/writing" label="Read my writing" variant="primary" />
          <TextLink href="/work" label="See the work" variant="secondary" />
        </div>
      </Container>

      {/* Data Strip */}
      <RevealOnScroll>
        <Container className={styles.dataSection}>
          <DataStrip
            items={[
              { value: '15+', label: 'Years Integrating' },
              { value: '3', label: 'Companies Built' },
              { value: 'AV → AI', label: 'Same Discipline' },
            ]}
          />
        </Container>
      </RevealOnScroll>

      {/* Recent Writing */}
      <RevealOnScroll>
        <Container as="section" className={styles.writingSection}>
          <div className={styles.sectionHeader}>
            <SectionLabel text="Recent Writing" />
            <Link href="/writing" className={styles.viewAll}>
              View all &rarr;
            </Link>
          </div>
          <WritingList posts={posts} variant="compact" />
        </Container>
      </RevealOnScroll>

      {/* Current Work */}
      <RevealOnScroll>
        <Container as="section" className={styles.workSection}>
          <SectionLabel text="Current Work" />
          <Heading size="md" className={styles.workHeading}>
            What I&rsquo;m <em>building.</em>
          </Heading>
          <div className={styles.workGrid}>
            <WorkCard
              kicker="Personal Project"
              title="The Family Agent"
              description="An AI system built for my family — morning routines, school logistics, gentle nudges. The hardest design decisions have nothing to do with the model."
              linkText="Read the build notes →"
            />
            <WorkCard
              kicker="In Progress"
              title="Patina"
              description="An AI integration tool for teams who want to connect their tools without losing control. Built on the belief that integration matters more than intelligence."
              linkText="Coming soon →"
            />
          </div>
        </Container>
      </RevealOnScroll>

      {/* Closing Quote */}
      <RevealOnScroll>
        <Container as="section" className={styles.quoteSection}>
          <p className={styles.closingQuote}>
            &ldquo;The best integration is invisible. The technology should disappear. What stays is the experience — simpler, more human, more honest than what came before.&rdquo;
          </p>
          <p className={styles.attribution}>— The thread that runs through all the work</p>
        </Container>
      </RevealOnScroll>
    </>
  )
}
