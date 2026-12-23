import { getPayloadClient } from '@/lib/payload'
import { personJsonLd } from '@/lib/metadata'
import { JournalNav } from '@/components/portfolio/journal/JournalNav'
import { JournalMasthead } from '@/components/portfolio/journal/JournalMasthead'
import { ArgumentSection } from '@/components/portfolio/journal/ArgumentSection'
import { EvidenceSection } from '@/components/portfolio/journal/EvidenceSection'
import { PracticeSection } from '@/components/portfolio/journal/PracticeSection'
import {
  WritingJournalSection,
  type JournalPost,
} from '@/components/portfolio/journal/WritingJournalSection'
import { ContactColophon, type SocialLink } from '@/components/portfolio/journal/ContactColophon'

// "Read the thesis" always opens the founding essay, whichever post is newest.
const THESIS_HREF = '/writing/on-artificial-integration'

const fallbackLede =
  'Everyone’s talking about Artificial Intelligence. I help organizations do the harder thing — integrate it into how people actually work, so teams get more capable, not more dependent.'

const fallbackPillars = [
  {
    number: '01',
    title: 'Vision Before Tools',
    text: 'Start with what the experience should feel like. The technology follows. When it works, you don’t notice the tech at all — you just notice that things work.',
  },
  {
    number: '02',
    title: 'Enable, Don’t Take Over',
    text: 'The best tools don’t replace the work — they help you do the work better. AI should make the path clearer, not walk it for you.',
  },
  {
    number: '03',
    title: 'Build It to Last',
    text: 'Patience over hype. Process over shortcuts. Something that holds together when life gets hard — not just something that demos well today.',
  },
]

const fallbackSocialLinks: SocialLink[] = [
  { label: 'Email', handle: 'kody@kochaver.com', url: 'mailto:kody@kochaver.com' },
  { label: 'LinkedIn', handle: '/in/kodykochaver', url: 'https://linkedin.com/in/kodykochaver' },
  { label: 'GitHub', handle: 'Kodeman', url: 'https://github.com/Kodeman' },
]

const fallbackPosts: JournalPost[] = [
  {
    title: 'On Artificial Integration: Why the Hardest Part of AI Isn’t the AI',
    excerpt:
      'The phrase landed at my kitchen table: artificial integration, not artificial intelligence. The discipline of designing workflows where AI reduces cognitive friction instead of adding to it.',
    href: '#',
    source: 'LinkedIn',
  },
  {
    title: 'Artificial Integration',
    excerpt: 'The working thesis, in its first public form.',
    href: '#',
    source: 'LinkedIn',
  },
]

export default async function PortfolioHomePage() {
  let pillars = fallbackPillars
  let socialLinks = fallbackSocialLinks
  let lede = fallbackLede
  let posts = fallbackPosts
  let thesisHref = '#writing'

  try {
    const payload = await getPayloadClient()

    const settingsData = await payload.findGlobal({ slug: 'portfolio-settings' })
    if (settingsData) {
      const cmsPillars = settingsData.philosophyPillars as typeof fallbackPillars | undefined
      if (cmsPillars?.length) pillars = cmsPillars
      const cmsLinks = settingsData.socialLinks as SocialLink[] | undefined
      if (cmsLinks?.length) {
        // The Journal contact ledger drops the sauna blog link (the colophon
        // keeps one quiet pointer instead) and leads with email.
        const filtered = cmsLinks.filter((l) => !l.url.includes('thesaunabuild.com'))
        if (filtered.length) {
          socialLinks = [...filtered].sort((a, b) =>
            a.url.startsWith('mailto:') ? -1 : b.url.startsWith('mailto:') ? 1 : 0,
          )
        }
      }
      // The masthead lede reads from the CMS (heroSubtext), set to the
      // adoption-audience copy. fallbackLede mirrors it for the DB-down case.
      if (settingsData.heroSubtext) lede = settingsData.heroSubtext as string
    }

    // §04 — professional writing only: portfolio-site posts, no sauna crossover.
    const postsData = await payload.find({
      collection: 'posts',
      where: {
        and: [{ site: { equals: 'portfolio' } }, { status: { equals: 'published' } }],
      },
      sort: '-publishedDate',
      limit: 6,
    })
    if (postsData.docs.length > 0) {
      posts = postsData.docs.map((doc: any) => ({
        title: doc.title || '',
        excerpt: doc.excerpt || '',
        href: doc.slug ? `/writing/${doc.slug}` : '#',
        source: 'LinkedIn',
      }))
      thesisHref = THESIS_HREF
    }
  } catch {
    // Database not connected — fall back to static content silently
  }

  return (
    <main className="min-h-screen bg-journal-paper text-journal-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd()) }}
      />
      <JournalNav />
      <JournalMasthead lede={lede} thesisHref={thesisHref} />
      <ArgumentSection pillars={pillars} />
      <EvidenceSection />
      <PracticeSection />
      <WritingJournalSection posts={posts} />
      <ContactColophon links={socialLinks} />
    </main>
  )
}
