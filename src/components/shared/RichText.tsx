import { RichText as PayloadRichText } from '@payloadcms/richtext-lexical/react'
import { cn } from '@/lib/utils'

const siteClasses = {
  portfolio: 'richtext-portfolio',
  'sauna-build': 'richtext-sauna',
  journal: 'richtext-journal',
} as const

interface RichTextProps {
  content: any
  site?: keyof typeof siteClasses
  className?: string
}

export function RichText({ content, site = 'portfolio', className }: RichTextProps) {
  if (!content) return null

  return (
    <div className={cn(siteClasses[site], 'max-w-none', className)}>
      <PayloadRichText data={content} />
    </div>
  )
}
