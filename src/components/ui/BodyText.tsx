import styles from './BodyText.module.css'

interface BodyTextProps {
  size?: 'lg' | 'md' | 'sm'
  children: React.ReactNode
  className?: string
}

export function BodyText({ size = 'md', children, className }: BodyTextProps) {
  return (
    <p className={`${styles.body} ${styles[size]}${className ? ` ${className}` : ''}`}>
      {children}
    </p>
  )
}
