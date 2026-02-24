import { ProjectRow } from './ProjectRow'

interface WorkSectionProps {
  projects: Array<{
    title: string
    statusLabel: string
    shortDescription: string
    tags: string[]
  }>
}

export function WorkSection({ projects }: WorkSectionProps) {
  return (
    <section id="work" className="bg-white py-24 md:py-32 px-6">
      <div className="max-w-[900px] mx-auto">
        <span className="block font-mono text-[0.62rem] uppercase tracking-[0.15em] text-portfolio-accent mb-4">
          Current Work
        </span>
        <h2 className="font-instrument text-[2.5rem] tracking-[-0.02em] text-portfolio-text mb-12">
          Building in the open.
        </h2>

        <div>
          {projects.map((project) => (
            <ProjectRow
              key={project.title}
              title={project.title}
              statusLabel={project.statusLabel}
              shortDescription={project.shortDescription}
              tags={project.tags}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
