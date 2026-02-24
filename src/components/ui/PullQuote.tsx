import styles from './PullQuote.module.css'

interface PullQuoteProps {
  text: string
  className?: string
}

export function PullQuote({ text, className }: PullQuoteProps) {
  return (
    <blockquote className={`${styles.quote}${className ? ` ${className}` : ''}`}>
      <p className={styles.text}>{text}</p>
    </blockquote>
  )
}
