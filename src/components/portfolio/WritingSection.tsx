import { WritingLink } from './WritingLink'

interface WritingSectionProps {
  posts: Array<{
    source: string
    title: string
    excerpt: string
    href: string
  }>
}

export function WritingSection({ posts }: WritingSectionProps) {
  return (
    <section id="writing" className="bg-portfolio-bg py-24 md:py-32 px-6">
      <div className="max-w-[900px] mx-auto">
        <span className="block font-mono text-[0.62rem] uppercase tracking-[0.15em] text-portfolio-accent mb-4">
          Writing
        </span>
        <h2 className="font-instrument text-[2.5rem] tracking-[-0.02em] text-portfolio-text mb-12">
          Thinking out loud.
        </h2>

        <div>
          {posts.map((post) => (
            <WritingLink
              key={post.title}
              source={post.source}
              title={post.title}
              excerpt={post.excerpt}
              href={post.href}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
