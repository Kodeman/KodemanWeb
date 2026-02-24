import styles from './Container.module.css'

interface ContainerProps {
  children: React.ReactNode
  className?: string
  as?: 'div' | 'section' | 'article' | 'main'
}

export function Container({ children, className, as: Tag = 'div' }: ContainerProps) {
  return (
    <Tag className={`${styles.container}${className ? ` ${className}` : ''}`}>
      {children}
    </Tag>
  )
}
