import type { Metadata } from 'next'
import { Instrument_Serif, Source_Sans_3, DM_Serif_Display } from 'next/font/google'
import { libreBaskerville, crimsonPro, instrumentSans, jetbrainsMono, archivo } from '@/lib/fonts'
import { Analytics } from '@vercel/analytics/react'
import './globals.css'

// Legacy fonts for sauna-build site
const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-instrument-serif',
  display: 'swap',
})

const sourceSans = Source_Sans_3({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-source-sans',
  display: 'swap',
})

const dmSerifDisplay = DM_Serif_Display({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-dm-serif-display',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Kochaver Platform',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${sourceSans.variable} ${dmSerifDisplay.variable} ${libreBaskerville.variable} ${crimsonPro.variable} ${instrumentSans.variable} ${jetbrainsMono.variable} ${archivo.variable}`}
    >
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
