import { RichText as PayloadRichText } from '@payloadcms/richtext-lexical/react'
import { cn } from '@/lib/utils'

interface RichTextProps {
  content: any
  site?: 'portfolio' | 'sauna-build'
  className?: string
}

export function RichText({ content, site = 'portfolio', className }: RichTextProps) {
  if (!content) return null

  return (
    <div
      className={cn(
        'prose max-w-none',
        site === 'portfolio' && [
          'prose-headings:font-instrument prose-headings:tracking-[-0.02em]',
          'prose-p:font-sans prose-p:font-light prose-p:text-[1.05rem] prose-p:leading-[1.8]',
          'prose-p:text-portfolio-text-secondary',
          'prose-strong:font-medium prose-strong:text-portfolio-text',
          'prose-a:text-portfolio-accent prose-a:underline-offset-4',
          'prose-blockquote:border-l-portfolio-accent prose-blockquote:italic',
        ],
        site === 'sauna-build' && [
          'prose-headings:font-dm-serif',
          'prose-p:font-sans prose-p:text-[1.05rem] prose-p:leading-[1.85]',
          'prose-p:text-sauna-text-secondary',
          'prose-strong:font-medium prose-strong:text-sauna-text',
          'prose-a:text-sauna-accent prose-a:underline-offset-4',
          'prose-blockquote:border-l-sauna-accent prose-blockquote:italic',
          'prose-li:text-sauna-text-secondary',
        ],
        className,
      )}
    >
      <PayloadRichText data={content} />
    </div>
  )
}
