import styles from './Kicker.module.css'

interface KickerProps {
  text: string
  className?: string
}

export function Kicker({ text, className }: KickerProps) {
  return (
    <span className={`${styles.kicker}${className ? ` ${className}` : ''}`}>
      {text}
    </span>
  )
}
