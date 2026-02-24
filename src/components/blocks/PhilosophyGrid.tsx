import styles from './PhilosophyGrid.module.css'

interface PhilosophyItem {
  name: string
  description: string
}

interface PhilosophyGridProps {
  items: PhilosophyItem[]
}

export function PhilosophyGrid({ items }: PhilosophyGridProps) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.background} />
      <div className={styles.grid}>
        {items.map((item, i) => (
          <div key={i} className={styles.item}>
            <div className={styles.name}>{item.name}</div>
            <p className={styles.description}>{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
