import { Tag } from '@/components/ui/Tag'
import styles from './ProjectCard.module.css'

interface DataPoint {
  value: string
  label: string
}

interface ProjectCardProps {
  tagLabel: string
  name: string
  role: string
  description: string
  linkText?: string
  dataPoints: DataPoint[]
}

export function ProjectCard({
  tagLabel,
  name,
  role,
  description,
  linkText,
  dataPoints,
}: ProjectCardProps) {
  return (
    <div className={styles.card}>
      <div className={styles.info}>
        <Tag label={tagLabel} />
        <h3 className={styles.name}>{name}</h3>
        <p className={styles.role}>{role}</p>
        <p className={styles.description}>{description}</p>
        {linkText && <span className={styles.linkText}>{linkText}</span>}
      </div>
      <div className={styles.dataGrid}>
        {dataPoints.slice(0, 4).map((dp, i) => (
          <div key={i} className={styles.dataCell}>
            <div className={styles.dataValue}>{dp.value}</div>
            <div className={styles.dataLabel}>{dp.label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
