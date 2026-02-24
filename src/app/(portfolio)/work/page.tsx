import type { Metadata } from 'next'
import { generatePortfolioMetadata } from '@/lib/metadata'
import { Container } from '@/components/layout/Container'
import { Heading } from '@/components/ui/Heading'
import { BodyText } from '@/components/ui/BodyText'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { RevealOnScroll } from '@/components/ui/RevealOnScroll'
import { ProjectCard } from '@/components/blocks/ProjectCard'
import { PhilosophyGrid } from '@/components/blocks/PhilosophyGrid'
import { getPayloadClient } from '@/lib/payload'
import styles from './page.module.css'

export const metadata: Metadata = generatePortfolioMetadata({
  title: 'Work',
})

const fallbackProjects = [
  {
    tagLabel: 'Current',
    name: 'The Family Agent',
    role: 'AI Integration · Personal Project',
    description: 'An AI system built for my family — morning routines, school logistics, gentle nudges. The hardest design decisions have nothing to do with the model.',
    linkText: 'Read the build notes →',
    dataPoints: [
      { value: '3', label: 'Kids Supported' },
      { value: 'v4', label: 'Current Version' },
      { value: '1', label: 'Nudge Per Morning' },
      { value: '0', label: 'Follow-ups' },
    ],
  },
  {
    tagLabel: 'In Progress',
    name: 'Patina',
    role: 'Product · AI Integration Tool',
    description: 'An AI integration tool for teams who want to connect their tools without losing control. Built on the belief that integration matters more than intelligence.',
    linkText: 'Coming soon →',
    dataPoints: [
      { value: 'AI', label: 'Integration Focus' },
      { value: 'B2B', label: 'Market' },
      { value: '2026', label: 'Target Launch' },
      { value: 'Solo', label: 'Built By' },
    ],
  },
  {
    tagLabel: 'Founded',
    name: 'Jydo',
    role: 'Founder · Interoperability Platform',
    description: 'We built an interoperability layer that an entire industry assumed already existed. It didn\'t. That gap taught me that the most valuable thing you can build is what everyone assumes is already there.',
    linkText: '',
    dataPoints: [
      { value: '1000s', label: 'Devices Managed' },
      { value: 'AV', label: 'Industry' },
      { value: 'SaaS', label: 'Model' },
      { value: 'Multi', label: 'Vendor Support' },
    ],
  },
  {
    tagLabel: 'Founded',
    name: 'Blacktee',
    role: 'Founder · AV Integration Services',
    description: 'Started as an AV integration company. We built internal tools to simplify our own delivery — then realized those tools could solve the same problem for others.',
    linkText: '',
    dataPoints: [
      { value: 'Ops', label: 'Origin' },
      { value: 'Tool', label: 'Became Product' },
      { value: 'AV', label: 'Industry' },
      { value: 'B2B', label: 'Market' },
    ],
  },
  {
    tagLabel: 'Enterprise',
    name: 'Avidex',
    role: 'Sr. Analyst · Enterprise AV Integration',
    description: 'Where I learned what enterprise complexity actually looks like — dozens of vendors, thousands of endpoints, and real people who just want the meeting to work.',
    linkText: '',
    dataPoints: [
      { value: 'Enterprise', label: 'Scale' },
      { value: 'Multi', label: 'Vendor Integration' },
      { value: 'Ops', label: 'Focus' },
      { value: 'AV', label: 'Industry' },
    ],
  },
]

const philosophyItems = [
  {
    name: 'Vision Before Tools',
    description: 'Technology should serve a clear purpose. I start every engagement by understanding the end state — then work backward to find the simplest path there.',
  },
  {
    name: 'Enable, Don\'t Take Over',
    description: 'The best systems make people more capable, not more dependent. I build tools that amplify human judgment instead of replacing it.',
  },
  {
    name: 'Build It to Last',
    description: 'Quick wins are easy. I focus on architecture and decisions that compound over time — systems that get better the longer they run.',
  },
]

export default async function WorkPage() {
  let projects = fallbackProjects

  try {
    const payload = await getPayloadClient()
    const projectsData = await payload.find({
      collection: 'projects',
      sort: 'sortOrder',
      limit: 20,
    })
    if (projectsData.docs.length > 0) {
      projects = projectsData.docs.map((doc: any) => ({
        tagLabel: doc.tagLabel || '',
        name: doc.name || '',
        role: doc.role || '',
        description: doc.description || '',
        linkText: doc.linkText || '',
        dataPoints: doc.dataPoints || [],
      }))
    }
  } catch {
    // Database not connected — use fallback data
  }

  return (
    <>
      <Container as="section" className={styles.hero}>
        <SectionLabel text="Work" />
        <Heading size="lg" className={styles.heading}>
          Building the layer <em>between technology and people.</em>
        </Heading>
        <div className={styles.subtitle}>
          <BodyText size="md">
            From enterprise AV to AI agents — every project below shares the same DNA: find the complexity, build the bridge, make it invisible.
          </BodyText>
        </div>
      </Container>

      <Container className={styles.projects}>
        {projects.map((project, i) => (
          <RevealOnScroll key={project.name} delay={i < 3 ? (i as 0 | 1 | 2) : 0}>
            <div className={i === 0 ? styles.firstProject : undefined}>
              <ProjectCard
                tagLabel={project.tagLabel}
                name={project.name}
                role={project.role}
                description={project.description}
                linkText={project.linkText}
                dataPoints={project.dataPoints}
              />
            </div>
          </RevealOnScroll>
        ))}
      </Container>

      <RevealOnScroll>
        <Container as="section" className={styles.philosophy}>
          <SectionLabel text="Philosophy" />
          <Heading size="md" className={styles.philosophyHeading}>
            Three principles that run through <em>everything.</em>
          </Heading>
          <PhilosophyGrid items={philosophyItems} />
        </Container>
      </RevealOnScroll>
    </>
  )
}
