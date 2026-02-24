import { generateSaunaMetadata } from '@/lib/metadata'

export const metadata = generateSaunaMetadata()

export default function SaunaBuildLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
