'use client'

import { useState } from 'react'
import styles from './page.module.css'

const categories = [
  { label: 'All', value: 'all' },
  { label: 'Observation', value: 'observation' },
  { label: 'Position', value: 'position' },
  { label: 'Reflection', value: 'reflection' },
  { label: 'Build Update', value: 'build' },
]

interface WritingFiltersProps {
  children: React.ReactNode
}

export function WritingFilters({ children }: WritingFiltersProps) {
  const [active, setActive] = useState('all')

  const handleFilter = (value: string) => {
    setActive(value)
    const items = document.querySelectorAll('[data-category]')
    items.forEach((item) => {
      const el = item as HTMLElement
      if (value === 'all' || el.dataset.category === value) {
        el.style.display = ''
      } else {
        el.style.display = 'none'
      }
    })
  }

  return (
    <>
      <div className={styles.filters}>
        {categories.map((cat) => (
          <button
            key={cat.value}
            className={`${styles.filterBtn}${active === cat.value ? ` ${styles.filterBtnActive}` : ''}`}
            onClick={() => handleFilter(cat.value)}
          >
            {cat.label}
          </button>
        ))}
      </div>
      {children}
    </>
  )
}
