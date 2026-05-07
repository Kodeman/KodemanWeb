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
        site === 'portfolio' ? 'richtext-portfolio' : 'richtext-sauna',
        'max-w-none',
        className,
      )}
    >
      <PayloadRichText data={content} />
    </div>
  )
}
