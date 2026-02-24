import styles from './CareerThread.module.css'

interface CareerItem {
  year: string
  title: string
  description: string
}

interface CareerThreadProps {
  items: CareerItem[]
}

export function CareerThread({ items }: CareerThreadProps) {
  return (
    <div className={styles.list}>
      {items.map((item, i) => (
        <div key={i} className={styles.item}>
          <span className={styles.year}>{item.year}</span>
          <div>
            <div className={styles.title}>{item.title}</div>
            <p className={styles.description}>{item.description}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
