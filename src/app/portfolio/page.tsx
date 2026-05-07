import { getPayloadClient } from '@/lib/payload'
import { personJsonLd } from '@/lib/metadata'
import { FadeIn } from '@/components/shared/FadeIn'
import { PortfolioNav } from '@/components/portfolio/PortfolioNav'
import { PortfolioHero } from '@/components/portfolio/PortfolioHero'
import { AboutSection } from '@/components/portfolio/AboutSection'
import { PhilosophySection } from '@/components/portfolio/PhilosophySection'
import { WorkSection } from '@/components/portfolio/WorkSection'
import { QuoteBlock } from '@/components/portfolio/QuoteBlock'
import { WritingSection } from '@/components/portfolio/WritingSection'
import { ConnectSection } from '@/components/portfolio/ConnectSection'
import { PortfolioFooter } from '@/components/portfolio/PortfolioFooter'

// Fallback data when Payload is not connected (PRD §11.4)
const fallbackSettings = {
  tagline: 'Artificial Integration',
  heroHeading: 'I bring complex systems together and make them simple.',
  heroSubtext:
    'Helping people and organizations integrate AI into real life — with intention, patience, and a focus on what actually lasts.',
  aboutText: null,
  quoteText:
    'The best integration is invisible. When it works, people don\'t notice the technology. They just notice that things work.',
  philosophyPillars: [
    {
      number: '01',
      title: 'Vision Before Tools',
      text: 'Start with what the experience should feel like. The technology follows. When it works, you don\'t notice the tech at all — you just notice that things work.',
    },
    {
      number: '02',
      title: 'Enable, Don\'t Take Over',
      text: 'The best tools don\'t replace the work — they help you do the work better. AI should make the path clearer, not walk it for you.',
    },
    {
      number: '03',
      title: 'Build It to Last',
      text: 'Patience over hype. Process over shortcuts. Something that holds together when life gets hard — not just something that demos well today.',
    },
  ],
  socialLinks: [
    {
      label: 'LinkedIn',
      handle: '/in/kodykochaver',
      url: 'https://linkedin.com/in/kodykochaver',
    },
    {
      label: 'GitHub',
      handle: 'Coming soon',
      url: '#',
    },
    {
      label: 'Blog',
      handle: 'thesaunabuild.com',
      url: 'https://thesaunabuild.com',
    },
    {
      label: 'Email',
      handle: 'Say hello',
      url: 'mailto:kody@kochaver.com',
    },
  ],
}

const fallbackProjects = [
  {
    title: 'Family Agent',
    statusLabel: 'active',
    shortDescription:
      'A home AI system designed around a single principle: help my kids build good habits, not do their work for them. The hardest design decisions have nothing to do with the tech.',
    tags: ['Agent Orchestration', 'MCP', 'Human-Centered AI'],
  },
  {
    title: 'Patina',
    statusLabel: 'active',
    shortDescription:
      'AI-powered tooling built to solve real workflow problems — exploring how automation can augment daily work without adding complexity.',
    tags: ['AI Tooling', 'Workflow Design'],
  },
  {
    title: 'The Sauna Build',
    statusLabel: 'growing',
    shortDescription:
      'A DIY sauna project and community documenting the intersection of building with your hands and building a life in recovery. One board at a time.',
    tags: ['Recovery', 'Community', 'thesaunabuild.com'],
  },
]

const fallbackPosts = [
  {
    source: 'The Sauna Build',
    title: 'The Journey Behind The Sauna Build',
    excerpt:
      'Six months sober. If you\'d told me a year ago that I would be sitting here, reflecting on this milestone, I probably wouldn\'t have believed you.',
    href: 'https://thesaunabuild.com/posts/the-journey-behind-the-sauna-build',
  },
  {
    source: 'The Sauna Build',
    title: 'Don\'t do it alone.',
    excerpt:
      'Recovery isn\'t just about quitting something, it\'s about building something better in its place.',
    href: 'https://thesaunabuild.com/posts/dont-do-it-alone',
  },
  {
    source: 'The Sauna Build',
    title: 'Setbacks: Crafting a better path forward.',
    excerpt:
      'The initial momentum was exhilarating. Then came the zoning permit denial.',
    href: 'https://thesaunabuild.com/posts/setbacks-crafting-a-better-path-forward',
  },
]

export default async function PortfolioHomePage() {
  let settings: typeof fallbackSettings = fallbackSettings
  let projects: typeof fallbackProjects = fallbackProjects
  let posts: typeof fallbackPosts = fallbackPosts

  try {
    const payload = await getPayloadClient()

    // Fetch portfolio settings
    const settingsData = await payload.findGlobal({ slug: 'portfolio-settings' })
    if (settingsData) {
      settings = {
        tagline: (settingsData.tagline as string) || fallbackSettings.tagline,
        heroHeading: (settingsData.heroHeading as string) || fallbackSettings.heroHeading,
        heroSubtext: (settingsData.heroSubtext as string) || fallbackSettings.heroSubtext,
        aboutText: (settingsData.aboutText as any) || fallbackSettings.aboutText,
        quoteText: (settingsData.quoteText as string) || fallbackSettings.quoteText,
        philosophyPillars:
          (settingsData.philosophyPillars as typeof fallbackSettings.philosophyPillars)?.length
            ? (settingsData.philosophyPillars as typeof fallbackSettings.philosophyPillars)
            : fallbackSettings.philosophyPillars,
        socialLinks:
          (settingsData.socialLinks as typeof fallbackSettings.socialLinks)?.length
            ? (settingsData.socialLinks as typeof fallbackSettings.socialLinks)
            : fallbackSettings.socialLinks,
      }
    }

    // Fetch projects
    const projectsData = await payload.find({
      collection: 'projects',
      sort: 'sortOrder',
    })
    if (projectsData.docs.length > 0) {
      projects = projectsData.docs.map((doc: any) => ({
        title: doc.title || '',
        statusLabel: doc.statusLabel || 'active',
        shortDescription: doc.shortDescription || '',
        tags: doc.tags?.map((t: any) => t.tag).filter(Boolean) || [],
      }))
    }

    // Fetch posts
    const postsData = await payload.find({
      collection: 'posts',
      where: {
        or: [
          { site: { equals: 'portfolio' } },
          { featured: { equals: true } },
        ],
      },
      sort: '-publishedDate',
      limit: 6,
    })
    if (postsData.docs.length > 0) {
      posts = postsData.docs.map((doc: any) => ({
        source: doc.site === 'sauna-build' ? 'The Sauna Build' : 'LinkedIn',
        title: doc.title || '',
        excerpt: doc.excerpt || '',
        href:
          doc.site === 'sauna-build'
            ? `https://thesaunabuild.com/posts/${doc.slug}`
            : doc.slug
              ? `/portfolio/${doc.slug}`
              : '#',
      }))
    }
  } catch {
    // Database not connected — use fallback data silently
  }

  return (
    <main className="min-h-screen bg-portfolio-bg text-portfolio-text">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd()) }}
      />
      <PortfolioNav />

      <PortfolioHero
        tagline={settings.tagline}
        heading={settings.heroHeading}
        subtext={settings.heroSubtext}
      />

      <FadeIn>
        <AboutSection aboutText={settings.aboutText} />
      </FadeIn>

      <FadeIn>
        <PhilosophySection pillars={settings.philosophyPillars} />
      </FadeIn>

      <FadeIn>
        <WorkSection projects={projects} />
      </FadeIn>

      <FadeIn>
        <QuoteBlock text={settings.quoteText} />
      </FadeIn>

      <FadeIn>
        <WritingSection posts={posts} />
      </FadeIn>

      <FadeIn>
        <ConnectSection links={settings.socialLinks} />
      </FadeIn>

      <PortfolioFooter />
    </main>
  )
}
