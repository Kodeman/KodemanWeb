import Link from 'next/link'
import styles from './TextLink.module.css'

interface TextLinkProps {
  href: string
  label: string
  variant?: 'primary' | 'secondary'
  className?: string
}

export function TextLink({ href, label, variant = 'primary', className }: TextLinkProps) {
  const isExternal = href.startsWith('http') || href.startsWith('mailto:')
  const cls = `${styles.link} ${styles[variant]}${className ? ` ${className}` : ''}`

  if (isExternal) {
    return (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
        {label}
      </a>
    )
  }

  return (
    <Link href={href} className={cls}>
      {label}
    </Link>
  )
}
