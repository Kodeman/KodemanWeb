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

// Fallback data when Payload is not connected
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
      text: 'Technology should serve a clear purpose. I start every engagement by understanding the end state — then work backward to find the simplest path there.',
    },
    {
      number: '02',
      title: 'Enable, Don\'t Take Over',
      text: 'The best systems make people more capable, not more dependent. I build tools that amplify human judgment instead of replacing it.',
    },
    {
      number: '03',
      title: 'Build It to Last',
      text: 'Quick wins are easy. I focus on architecture and decisions that compound over time — systems that get better the longer they run.',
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
    title: 'Jydo',
    statusLabel: 'active',
    shortDescription:
      'AI-powered agents for service businesses. Automating scheduling, follow-ups, and client communication without losing the personal touch.',
    tags: ['AI Agents', 'SaaS', 'Automation'],
  },
  {
    title: 'Blacktee',
    statusLabel: 'growing',
    shortDescription:
      'Creative studio and brand systems. Digital identity, design direction, and strategic creative for forward-thinking brands.',
    tags: ['Branding', 'Creative', 'Design Systems'],
  },
  {
    title: 'The Sauna Build',
    statusLabel: 'active',
    shortDescription:
      'Documenting the process of building a backyard sauna from scratch — and the thinking behind every decision.',
    tags: ['Content', 'Building', 'Documentation'],
  },
  {
    title: 'This Portfolio',
    statusLabel: 'active',
    shortDescription:
      'A multi-tenant platform running kochaver.com and thesaunabuild.com on shared infrastructure with Payload CMS.',
    tags: ['Next.js', 'Payload CMS', 'Multi-tenant'],
  },
]

const fallbackPosts = [
  {
    source: 'The Sauna Build',
    title: 'Starting from the Foundation',
    excerpt:
      'Every good build starts with understanding the ground you\'re working with. Here\'s how I approached the first phase.',
    href: '/sauna-build',
  },
  {
    source: 'LinkedIn',
    title: 'Why AI Integration Matters More Than AI Itself',
    excerpt:
      'The companies winning with AI aren\'t the ones with the best models — they\'re the ones with the best integration.',
    href: 'https://linkedin.com/in/kodykochaver',
  },
  {
    source: 'The Sauna Build',
    title: 'Choosing the Right Wood',
    excerpt:
      'Cedar, pine, or hemlock? The decision matters more than you think — and it\'s not just about aesthetics.',
    href: '/sauna-build',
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
            ? `/sauna-build/${doc.slug}`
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
