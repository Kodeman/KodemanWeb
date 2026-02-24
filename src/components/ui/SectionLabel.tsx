import styles from './SectionLabel.module.css'

interface SectionLabelProps {
  text: string
  className?: string
}

export function SectionLabel({ text, className }: SectionLabelProps) {
  return (
    <div className={`${styles.label}${className ? ` ${className}` : ''}`}>
      {text}
    </div>
  )
}
