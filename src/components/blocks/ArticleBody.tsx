import styles from './ArticleBody.module.css'

interface ArticleBodyProps {
  children: React.ReactNode
}

export function ArticleBody({ children }: ArticleBodyProps) {
  return (
    <div className={styles.article}>
      {children}
    </div>
  )
}
