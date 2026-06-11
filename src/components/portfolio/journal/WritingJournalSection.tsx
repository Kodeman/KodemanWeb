import { FadeIn } from '@/components/shared/FadeIn'
import { SectionHead } from './SectionHead'

export interface JournalPost {
  title: string
  excerpt: string
  href: string
  source: string
}

export function WritingJournalSection({ posts }: { posts: JournalPost[] }) {
  return (
    <section id="writing" className="border-t border-journal-line-strong bg-journal-bright">
      <div className="max-w-[1100px] mx-auto px-6 py-20 md:py-28">
        <FadeIn>
          <SectionHead id="§04" title="The Writing" note="Essays & notes" />
          <p className="font-journal-sans text-journal-ink-soft max-w-[620px] text-base leading-relaxed mb-14">
            The thesis, argued in public. Working papers on AI adoption and the discipline of
            integration.
          </p>
        </FadeIn>

        <div className="border-t border-journal-line-strong">
          {posts.map((post, i) => (
            <FadeIn key={post.href + post.title} delay={Math.min(i * 80, 320)}>
              <a
                href={post.href}
                className="grid grid-cols-[44px_1fr] md:grid-cols-[64px_1fr_120px] items-baseline gap-x-4 md:gap-x-6 gap-y-1 py-6 border-b border-journal-line transition-colors duration-200 hover:bg-journal-rubric/[0.05] group"
              >
                <span className="font-mono text-[11px] text-journal-rubric pt-1">
                  N.{String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="font-journal font-medium text-journal-ink text-lg md:text-[22px] group-hover:text-journal-rubric transition-colors duration-200">
                    {post.title}
                  </h3>
                  {post.excerpt ? (
                    <p className="font-journal-sans text-journal-ink-soft text-[14.5px] leading-relaxed mt-2 max-w-[640px]">
                      {post.excerpt}
                    </p>
                  ) : null}
                </div>
                <span className="col-start-2 md:col-start-3 md:text-right font-mono text-[9.5px] tracking-[0.16em] text-journal-ink-faint uppercase">
                  {post.source}
                </span>
              </a>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
