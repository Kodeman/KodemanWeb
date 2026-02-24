import Link from 'next/link'
import { Tag } from '@/components/ui/Tag'
import styles from './WritingItem.module.css'

interface WritingItemProps {
  title: string
  slug: string
  date: string
  category: string
  excerpt?: string
  variant?: 'compact' | 'full'
}

function formatDate(dateStr: string) {
  const d = new Date(dateStr)
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

export function WritingItem({
  title,
  slug,
  date,
  category,
  excerpt,
  variant = 'compact',
}: WritingItemProps) {
  return (
    <div className={styles[variant]} data-category={category}>
      <span className={styles.date}>{formatDate(date)}</span>
      <div className={styles.content}>
        <Link href={`/writing/${slug}`} className={styles.title}>
          {title}
        </Link>
        {variant === 'full' && excerpt && (
          <p className={styles.excerpt}>{excerpt}</p>
        )}
      </div>
      <div className={styles.tagWrap}>
        <Tag label={category} />
      </div>
    </div>
  )
}
