import { generatePortfolioMetadata } from '@/lib/metadata'

export const metadata = generatePortfolioMetadata()

export default function PortfolioLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
