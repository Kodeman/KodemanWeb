import styles from './ProseContainer.module.css'

interface ProseContainerProps {
  children: React.ReactNode
  className?: string
}

export function ProseContainer({ children, className }: ProseContainerProps) {
  return (
    <div className={`${styles.prose}${className ? ` ${className}` : ''}`}>
      {children}
    </div>
  )
}
