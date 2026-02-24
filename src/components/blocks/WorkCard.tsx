import { Kicker } from '@/components/ui/Kicker'
import styles from './WorkCard.module.css'

interface WorkCardProps {
  kicker: string
  title: string
  description: string
  linkText?: string
}

export function WorkCard({ kicker, title, description, linkText }: WorkCardProps) {
  return (
    <div className={styles.card}>
      <Kicker text={kicker} />
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.description}>{description}</p>
      {linkText && <span className={styles.linkText}>{linkText}</span>}
    </div>
  )
}
