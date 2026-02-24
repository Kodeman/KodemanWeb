'use client'

import { useEffect, useRef } from 'react'

interface RevealOnScrollProps {
  children: React.ReactNode
  delay?: 0 | 1 | 2 | 3 | 4 | 5
  className?: string
}

export function RevealOnScroll({ children, delay = 0, className }: RevealOnScrollProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('visible')
          observer.unobserve(el)
        }
      },
      {
        threshold: 0.06,
        rootMargin: '0px 0px -30px 0px',
      }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const delayClass = delay > 0 ? ` reveal-d${delay}` : ''

  return (
    <div
      ref={ref}
      className={`reveal${delayClass}${className ? ` ${className}` : ''}`}
    >
      {children}
    </div>
  )
}
