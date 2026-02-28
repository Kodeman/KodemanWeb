import type { Payload } from 'payload'
import { richText, paragraph, text, bold, heading } from './lexical'

const PROJECTS = [
  {
    title: 'Family Agent',
    slug: 'family-agent',
    statusLabel: 'active' as const,
    sortOrder: 1,
    tags: [{ tag: 'Agent Orchestration' }, { tag: 'MCP' }, { tag: 'Human-Centered AI' }],
    shortDescription:
      'A home AI system designed around a single principle: help my kids build good habits, not do their work for them. The hardest design decisions have nothing to do with the tech.',
    description: richText(
      paragraph(
        text(
          'Family Agent is a home AI system designed around a single principle: help my kids build good habits, not do their work for them. It coordinates across calendars, chore lists, and school routines — but the hardest design decisions have nothing to do with the technology.',
        ),
      ),
      paragraph(
        text(
          'This project explores what it means to build AI that serves a family rather than replacing parental judgment. Every feature goes through the same filter: does this help my kids grow, or does it just make things more convenient for me?',
        ),
      ),
    ),
    links: [] as { label: string; url: string }[],
  },
  {
    title: 'Patina',
    slug: 'patina',
    statusLabel: 'active' as const,
    sortOrder: 2,
    tags: [{ tag: 'AI Tooling' }, { tag: 'Workflow Design' }],
    shortDescription:
      'AI-powered tooling for design workflows — built to solve real problems, not add new ones. Part of an ongoing exploration into how AI can augment daily work without getting in the way.',
    description: richText(
      paragraph(
        text(
          'Patina is a collection of AI-powered tools built to solve real workflow problems. Rather than chasing novelty, each tool is designed to augment daily work without adding complexity.',
        ),
      ),
      paragraph(
        text(
          'The project is an ongoing exploration of how AI can fit naturally into existing workflows — becoming more useful over time, like a tool that develops character through use.',
        ),
      ),
    ),
    links: [] as { label: string; url: string }[],
  },
  {
    title: 'The Sauna Build',
    slug: 'the-sauna-build',
    statusLabel: 'growing' as const,
    sortOrder: 3,
    tags: [{ tag: 'Recovery' }, { tag: 'Community' }, { tag: 'thesaunabuild.com' }],
    shortDescription:
      'A DIY sauna project and community documenting the intersection of building with your hands and building a life in recovery. One board at a time.',
    description: richText(
      paragraph(
        text(
          'The Sauna Build is more than a construction project. It is a community documenting the intersection of building with your hands and building a life in recovery.',
        ),
      ),
      paragraph(
        text(
          'What started as one family\'s plan to build a backyard sauna has grown into a resource for anyone drawn to intentional building, cold plunges, heat therapy, and the discipline of doing hard things — one board at a time.',
        ),
      ),
    ),
    links: [{ label: 'Visit Site', url: 'https://thesaunabuild.com' }],
  },
]

export async function seedProjects(payload: Payload) {
  for (const project of PROJECTS) {
    const existing = await payload.find({
      collection: 'projects',
      where: { slug: { equals: project.slug } },
    })

    if (existing.totalDocs > 0) {
      console.log(`  Project "${project.title}" already exists, skipping.`)
      continue
    }

    await payload.create({
      collection: 'projects',
      data: {
        title: project.title,
        slug: project.slug,
        statusLabel: project.statusLabel,
        sortOrder: project.sortOrder,
        tags: project.tags,
        shortDescription: project.shortDescription,
        description: project.description,
        links: project.links,
      },
    })
  }
}
