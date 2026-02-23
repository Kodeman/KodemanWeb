import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: {
    default: 'The Sauna Build — One Board at a Time',
    template: '%s — The Sauna Build',
  },
  description:
    'A DIY sauna building journey documenting recovery, community, and the power of creating something with purpose.',
}

export default function SaunaBuildLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
