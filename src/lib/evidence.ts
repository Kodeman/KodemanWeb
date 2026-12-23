// §02 The Evidence — the six case entries, single source of truth for the
// homepage ledger, /evidence index, and /evidence/[slug] detail pages.
// Narrative content is drafted; items marked in design/content-needed.md
// await Kody's verification (roles, scopes, outcomes, figures).

export type EvidenceStatus = 'shipped' | 'active'

export interface EvidenceEntry {
  slug: string
  id: string
  name: string
  /** Italic second line of the entry title, e.g. "made manageable." */
  titleSuffix: string
  /** One-liner for ledger rows */
  shortDescription: string
  status: EvidenceStatus
  domain: string
  role: string
  scope: string
  audience: string
  complex: string
  work: string
  simple: string
  outcome: { lead: string; accent: string }
  /** Planned drawing. Not shown on the site until it exists. */
  figure: { id: string; caption: string }
}

export const evidenceEntries: EvidenceEntry[] = [
  {
    slug: 'jydo',
    id: '001',
    name: 'Jydo',
    titleSuffix: 'a device fleet, made routine.',
    shortDescription:
      'Thousands of conference-room devices, one operational challenge — turned into an experience teams could actually run.',
    status: 'shipped',
    domain: 'Device operations',
    role: 'Co-Founder and CEO',
    scope: 'Conference-room device operations',
    audience: 'IT & AV operations teams',
    complex:
      'Thousands of conference-room devices across enterprise estates — every room slightly different, every failure a help-desk ticket, every rollout a one-off project.',
    work:
      'Built the operational layer that made the fleet manageable: one view of every device, one workflow for the person actually running the rooms — designed from the operator’s seat, not the spec sheet.',
    simple: 'Managing thousands of devices stopped being a fire drill. It became routine.',
    outcome: { lead: '1,000s of devices —', accent: 'one routine to run them.' },
    figure: { id: 'FIG. 03', caption: 'The fleet, before and after one operational layer.' },
  },
  {
    slug: 'blacktee',
    id: '002',
    name: 'Blacktee',
    titleSuffix: 'the internal fix, turned outward.',
    shortDescription:
      'The internal tools we built to simplify our own delivery became the product — solving the same problem for others.',
    status: 'shipped',
    domain: 'Delivery tooling',
    role: 'Co-Founder and CPO',
    scope: 'Internal delivery tooling',
    audience: 'Delivery teams & their clients',
    complex:
      'Our own delivery work was drowning in coordination overhead — the tools the work demanded didn’t exist, so people papered over the gaps with effort.',
    work:
      'Built the internal tools that simplified our own delivery first. Then recognized the pattern: the same tooling solved the same problem for everyone else — and turned it outward.',
    simple: 'The internal fix became the offering.',
    outcome: { lead: 'Tools built for us —', accent: 'turned into the product.' },
    figure: { id: 'FIG. 04', caption: 'The delivery workflow, friction marked and removed.' },
  },
  {
    slug: 'avidex',
    id: '003',
    name: 'Avidex',
    titleSuffix: 'enterprise AV, made manageable.',
    shortDescription: 'Complex enterprise AV systems made simple to use and simple to manage.',
    status: 'shipped',
    domain: 'Enterprise AV',
    role: 'Programmer',
    scope: 'Enterprise AV systems',
    audience: 'IT & facilities leadership',
    complex:
      'Enterprise AV estates that looked clean on paper and fell apart the moment real people touched them.',
    work:
      'Standardized the stack, simplified the management layer, designed for the person in the room — not the spec sheet.',
    simple: 'Systems people stopped noticing. They just worked.',
    outcome: { lead: 'Control software for', accent: 'Microsoft, Boeing, Google, and Adobe.' },
    figure: { id: 'FIG. 05', caption: 'The estate, before and after standardization.' },
  },
  {
    slug: 'family-agent',
    id: '004',
    name: 'Family Agent',
    titleSuffix: 'AI that builds habits, not dependence.',
    shortDescription:
      'A home AI system designed around a single principle: help my kids build good habits, not do their work for them.',
    status: 'active',
    domain: 'Home AI',
    role: 'Designer & builder',
    scope: 'Home AI system',
    audience: 'My own family',
    complex:
      'AI that helps kids too much teaches them nothing — the failure mode of every “homework helper” on the market. The hardest design decisions have nothing to do with the tech.',
    work:
      'Designing a home agent around one principle: help my kids build good habits, not do their work for them. The AI makes the path clearer; it never walks it for them.',
    simple: 'The AI nudges. The kids do the work.',
    outcome: { lead: 'Good habits —', accent: 'not outsourced homework.' },
    figure: { id: 'FIG. 02', caption: 'The habit loop — where the agent helps, where it must not.' },
  },
  {
    slug: 'patina',
    id: '005',
    name: 'Patina',
    titleSuffix: 'AI in the workflow, out of the way.',
    shortDescription:
      'AI-powered tooling for design workflows — built to solve real problems, not add new ones.',
    status: 'active',
    domain: 'Design tooling',
    role: 'Founder & builder',
    scope: 'AI tooling for design workflows',
    audience: 'Design & build teams',
    complex:
      'A designer’s day is full of friction AI could absorb — but most AI tooling adds a new workflow instead of removing one.',
    work:
      'Building AI-powered tooling that solves real workflow problems — augmentation that stays out of the way, measured by friction removed rather than features added.',
    simple: 'The tools disappear into the work.',
    outcome: { lead: 'Less friction —', accent: 'no new workflow.' },
    figure: { id: 'FIG. 06', caption: 'A designer’s day — friction points, before and after.' },
  },
  {
    slug: 'the-journal',
    id: '006',
    name: 'Kochaver.com',
    titleSuffix: 'the thesis, applied to itself.',
    shortDescription:
      'This site: designed, built, and maintained as a numbered system. The first proof of method.',
    status: 'active',
    domain: 'This site',
    role: 'Author & maintainer',
    scope: 'This site',
    audience: 'Anyone evaluating the thesis',
    complex:
      'A portfolio that claimed twenty years of making complex things simple — with nothing on the page to inspect.',
    work:
      'Rebuilt the site as a journal: numbered sections and statused entries. The same discipline the thesis asks of an AI rollout, applied to the site itself.',
    simple: 'The site is the first proof of method.',
    outcome: { lead: 'The claim —', accent: 'made inspectable.' },
    figure: { id: 'FIG. 01', caption: 'The integration gap — capability vs. adoption.' },
  },
]

export function getEvidenceEntry(slug: string): EvidenceEntry | undefined {
  return evidenceEntries.find((e) => e.slug === slug)
}
