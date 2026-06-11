import { getPayloadClient } from '@/lib/payload'
import { personJsonLd } from '@/lib/metadata'
import { JournalNav } from '@/components/portfolio/journal/JournalNav'
import { JournalMasthead } from '@/components/portfolio/journal/JournalMasthead'
import { ArgumentSection } from '@/components/portfolio/journal/ArgumentSection'
import { EvidenceSection, type EvidenceEntry } from '@/components/portfolio/journal/EvidenceSection'
import { PracticeSection } from '@/components/portfolio/journal/PracticeSection'
import {
  WritingJournalSection,
  type JournalPost,
} from '@/components/portfolio/journal/WritingJournalSection'
import { ContactColophon, type SocialLink } from '@/components/portfolio/journal/ContactColophon'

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

// §02 — career entries are static; current builds are enriched from the CMS
// where titles match, so statuses and descriptions stay editable in Payload.
const careerEntries: EvidenceEntry[] = [
  {
    id: '001',
    name: 'Jydo',
    description:
      'Thousands of conference-room devices, one operational challenge — turned into an experience teams could actually run.',
    status: 'shipped',
    domain: 'Device operations',
  },
  {
    id: '002',
    name: 'Blacktee',
    description:
      'The internal tools we built to simplify our own delivery became the product — solving the same problem for others.',
    status: 'shipped',
    domain: 'Delivery tooling',
  },
  {
    id: '003',
    name: 'Avidex',
    description: 'Complex enterprise AV systems made simple to use and simple to manage.',
    status: 'shipped',
    domain: 'Enterprise AV',
  },
]

const buildEntryDefaults: Record<string, Omit<EvidenceEntry, 'id'>> = {
  'Family Agent': {
    name: 'Family Agent',
    description:
      'A home AI system designed around a single principle: help my kids build good habits, not do their work for them.',
    status: 'active',
    domain: 'Home AI',
  },
  Patina: {
    name: 'Patina',
    description:
      'AI-powered tooling built to solve real workflow problems — augmenting daily design work without adding complexity.',
    status: 'active',
    domain: 'Design tooling',
  },
}

const siteEntry: Omit<EvidenceEntry, 'id'> = {
  name: 'Kochaver.com — The Journal',
  description:
    'This site: the thesis applied to itself. Designed, built, and maintained as a numbered system.',
  status: 'active',
  domain: 'This site',
}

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

function mapStatus(statusLabel: string | undefined): EvidenceEntry['status'] {
  if (statusLabel === 'growing') return 'growing'
  if (statusLabel === 'shipped') return 'shipped'
  return 'active'
}

export default async function PortfolioHomePage() {
  let pillars = fallbackPillars
  let socialLinks = fallbackSocialLinks
  let lede = fallbackLede
  let posts = fallbackPosts
  const buildEntries: Omit<EvidenceEntry, 'id'>[] = [
    buildEntryDefaults['Family Agent'],
    buildEntryDefaults['Patina'],
  ]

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
      // NOTE: heroSubtext in the CMS still carries the old hero copy ("a decade…").
      // The Journal lede ships from code until that field is rewritten for the
      // adoption audience — then re-enable:
      // if (settingsData.heroSubtext) lede = settingsData.heroSubtext as string
    }

    // Current builds — enrich the static defaults from the projects collection.
    const projectsData = await payload.find({ collection: 'projects', sort: 'sortOrder' })
    for (const doc of projectsData.docs as any[]) {
      const defaults = buildEntryDefaults[doc.title as string]
      if (!defaults) continue // sauna and anything else stays off the kochaver ledger
      const idx = buildEntries.findIndex((e) => e.name === defaults.name)
      buildEntries[idx] = {
        ...defaults,
        description: doc.shortDescription || defaults.description,
        status: mapStatus(doc.statusLabel),
      }
    }

    // §04 — professional writing only: portfolio-site posts, no sauna crossover.
    const postsData = await payload.find({
      collection: 'posts',
      where: { site: { equals: 'portfolio' } },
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
    }
  } catch {
    // Database not connected — fall back to static content silently
  }

  const entries: EvidenceEntry[] = [
    ...careerEntries,
    ...buildEntries.map((e, i) => ({
      ...e,
      id: String(careerEntries.length + i + 1).padStart(3, '0'),
    })),
    { ...siteEntry, id: '006' },
  ]

  const thesisHref = posts[0]?.href && posts[0].href !== '#' ? posts[0].href : '#writing'

  return (
    <main className="min-h-screen bg-journal-paper text-journal-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd()) }}
      />
      <JournalNav />
      <JournalMasthead lede={lede} thesisHref={thesisHref} />
      <ArgumentSection pillars={pillars} />
      <EvidenceSection entries={entries} />
      <PracticeSection />
      <WritingJournalSection posts={posts} />
      <ContactColophon links={socialLinks} />
    </main>
  )
}
