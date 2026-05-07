import type { Metadata } from 'next'
import { getPayloadClient } from '@/lib/payload'
import { generatePortfolioMetadata } from '@/lib/metadata'
import { PortfolioNav } from '@/components/portfolio/PortfolioNav'
import { PortfolioFooter } from '@/components/portfolio/PortfolioFooter'
import { ProjectRow } from '@/components/portfolio/ProjectRow'
import { FadeIn } from '@/components/shared/FadeIn'

export const metadata: Metadata = generatePortfolioMetadata({
  title: 'Work',
  description:
    'What I’m building in the open — from AI agents to DIY saunas.',
  alternates: { canonical: '/projects' },
})

interface ProjectItem {
  title: string
  statusLabel: string
  shortDescription: string
  tags: string[]
  links?: Array<{ label?: string | null; url?: string | null }>
}

const fallbackProjects: ProjectItem[] = [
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
    links: [{ label: 'Visit Site', url: 'https://thesaunabuild.com' }],
  },
]

export default async function ProjectsIndexPage() {
  let projects: ProjectItem[] = fallbackProjects

  try {
    const payload = await getPayloadClient()
    const data = await payload.find({
      collection: 'projects',
      sort: 'sortOrder',
      limit: 100,
    })

    if (data.docs.length > 0) {
      projects = data.docs.map((doc: any) => ({
        title: doc.title || '',
        statusLabel: doc.statusLabel || 'active',
        shortDescription: doc.shortDescription || '',
        tags: doc.tags?.map((t: any) => t.tag).filter(Boolean) || [],
        links: doc.links || [],
      }))
    }
  } catch {
    // Database not connected — fall back silently
  }

  return (
    <main className="min-h-screen bg-portfolio-bg text-portfolio-text">
      <PortfolioNav />

      <section className="bg-portfolio-dark text-portfolio-text-on-dark px-6 pt-32 pb-20 md:pt-40 md:pb-24">
        <div className="max-w-[900px] mx-auto">
          <span className="block font-mono text-[0.62rem] uppercase tracking-[0.15em] text-portfolio-accent mb-4">
            Work
          </span>
          <h1 className="font-instrument text-[2.8rem] md:text-[3.5rem] tracking-[-0.02em] leading-tight">
            Building in the open.
          </h1>
          <p className="font-sans font-light text-portfolio-text-dimmed text-base md:text-lg mt-4 max-w-2xl leading-relaxed">
            What I’m building right now — and what I’m learning from each. AI agents,
            tooling for real workflows, and a sauna in the backyard.
          </p>
        </div>
      </section>

      <FadeIn>
        <section className="bg-white py-16 md:py-24 px-6">
          <div className="max-w-[900px] mx-auto">
            <div>
              {projects.map((project) => (
                <div key={project.title}>
                  <ProjectRow
                    title={project.title}
                    statusLabel={project.statusLabel}
                    shortDescription={project.shortDescription}
                    tags={project.tags}
                  />
                  {project.links && project.links.length > 0 && (
                    <div className="-mt-4 mb-6 ml-0 sm:ml-0 flex flex-wrap gap-3">
                      {project.links.map((link) =>
                        link?.url ? (
                          <a
                            key={link.url}
                            href={link.url}
                            target={link.url.startsWith('http') ? '_blank' : undefined}
                            rel={link.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                            className="font-mono text-[0.62rem] uppercase tracking-[0.15em] text-portfolio-accent hover:underline underline-offset-4"
                          >
                            {link.label || 'Visit →'}
                          </a>
                        ) : null,
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      </FadeIn>

      <PortfolioFooter />
    </main>
  )
}
