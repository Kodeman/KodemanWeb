import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: {
    default: 'Kody Kochaver — Artificial Integration',
    template: '%s — Kody Kochaver',
  },
  description:
    'I bring complex systems together and make them simple. Helping people and organizations integrate AI into real life with intention.',
}

export default function PortfolioLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
