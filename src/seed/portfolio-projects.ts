import type { Payload } from 'payload'

const PORTFOLIO_PROJECTS = [
  {
    name: 'The Family Agent',
    slug: 'the-family-agent',
    tagLabel: 'Current',
    role: 'AI Integration · Personal Project',
    description:
      'An AI system built for my family — morning routines, school logistics, gentle nudges. The hardest design decisions have nothing to do with the model.',
    linkText: 'Read the build notes →',
    sortOrder: 1,
    dataPoints: [
      { value: '3', label: 'Kids Supported' },
      { value: 'v4', label: 'Current Version' },
      { value: '1', label: 'Nudge Per Morning' },
      { value: '0', label: 'Follow-ups' },
    ],
  },
  {
    name: 'Patina',
    slug: 'patina',
    tagLabel: 'In Progress',
    role: 'Product · AI Integration Tool',
    description:
      'An AI integration tool for teams who want to connect their tools without losing control. Built on the belief that integration matters more than intelligence.',
    linkText: 'Coming soon →',
    sortOrder: 2,
    dataPoints: [
      { value: 'AI', label: 'Integration Focus' },
      { value: 'B2B', label: 'Market' },
      { value: '2026', label: 'Target Launch' },
      { value: 'Solo', label: 'Built By' },
    ],
  },
  {
    name: 'Jydo',
    slug: 'jydo',
    tagLabel: 'Founded',
    role: 'Founder · Interoperability Platform',
    description:
      "We built an interoperability layer that an entire industry assumed already existed. It didn't. SaaS platform managing thousands of devices across multiple vendors.",
    linkText: '',
    sortOrder: 3,
    dataPoints: [
      { value: '1000s', label: 'Devices Managed' },
      { value: 'AV', label: 'Industry' },
      { value: 'SaaS', label: 'Model' },
      { value: 'Multi', label: 'Vendor Support' },
    ],
  },
  {
    name: 'Blacktee',
    slug: 'blacktee',
    tagLabel: 'Founded',
    role: 'Founder · AV Integration Services',
    description:
      'Started as an AV integration company. Built internal tools to simplify our own delivery — those tools became the product that led to Jydo.',
    linkText: '',
    sortOrder: 4,
    dataPoints: [
      { value: 'Ops', label: 'Origin' },
      { value: 'Tool', label: 'Became Product' },
      { value: 'AV', label: 'Industry' },
      { value: 'B2B', label: 'Market' },
    ],
  },
  {
    name: 'Avidex',
    slug: 'avidex',
    tagLabel: 'Enterprise',
    role: 'Sr. Analyst · Enterprise AV Integration',
    description:
      'Where I learned what enterprise complexity actually looks like — dozens of vendors, thousands of endpoints, and real people who just want the meeting to work.',
    linkText: '',
    sortOrder: 5,
    dataPoints: [
      { value: 'Enterprise', label: 'Scale' },
      { value: 'Multi', label: 'Vendor Integration' },
      { value: 'Ops', label: 'Focus' },
      { value: 'AV', label: 'Industry' },
    ],
  },
]

export async function seedPortfolioProjects(payload: Payload) {
  for (const project of PORTFOLIO_PROJECTS) {
    await payload.create({
      collection: 'projects',
      data: project as any,
    })
  }
}
