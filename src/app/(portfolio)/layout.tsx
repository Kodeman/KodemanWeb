import type { Metadata } from 'next'
import { generatePortfolioMetadata } from '@/lib/metadata'
import { Nav } from '@/components/layout/Nav'
import { Footer } from '@/components/layout/Footer'
import '@/styles/tokens.css'
import '@/styles/animations.css'
import '@/styles/globals.css'
import styles from './layout.module.css'

export const metadata: Metadata = generatePortfolioMetadata()

export default function PortfolioLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={styles.portfolio}>
      <Nav />
      <main>{children}</main>
      <Footer />
    </div>
  )
}
