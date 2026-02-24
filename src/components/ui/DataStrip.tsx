import styles from './DataStrip.module.css'

interface DataStripItem {
  value: string
  label: string
}

interface DataStripProps {
  items: DataStripItem[]
  className?: string
}

export function DataStrip({ items, className }: DataStripProps) {
  return (
    <div className={`${styles.strip}${className ? ` ${className}` : ''}`}>
      {items.map((item, i) => (
        <div key={i} className={styles.cell}>
          <div className={styles.value}>{item.value}</div>
          <div className={styles.label}>{item.label}</div>
        </div>
      ))}
    </div>
  )
}
