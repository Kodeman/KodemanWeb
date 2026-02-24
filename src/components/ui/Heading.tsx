import styles from './Heading.module.css'

type HeadingSize = 'xl' | 'lg' | 'md' | 'sm'
type HeadingTag = 'h1' | 'h2' | 'h3' | 'h4'

const defaultTag: Record<HeadingSize, HeadingTag> = {
  xl: 'h1',
  lg: 'h2',
  md: 'h3',
  sm: 'h4',
}

interface HeadingProps {
  size: HeadingSize
  as?: HeadingTag
  children: React.ReactNode
  className?: string
  style?: React.CSSProperties
}

export function Heading({ size, as, children, className, style }: HeadingProps) {
  const Tag = as || defaultTag[size]
  return (
    <Tag
      className={`${styles.heading} ${styles[size]}${className ? ` ${className}` : ''}`}
      style={style}
    >
      {children}
    </Tag>
  )
}
