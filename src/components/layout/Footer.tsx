import styles from './Footer.module.css'

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <span className={styles.copyright}>&copy; 2026 Kody Kochaver</span>
        <div className={styles.links}>
          <a
            href="https://linkedin.com/in/kodykochaver"
            className={styles.link}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/kodykochaver"
            className={styles.link}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <a
            href="https://thesaunabuild.com"
            className={styles.link}
            target="_blank"
            rel="noopener noreferrer"
          >
            The Sauna Build
          </a>
        </div>
      </div>
    </footer>
  )
}
