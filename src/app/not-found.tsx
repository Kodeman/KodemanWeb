import Link from 'next/link'
import { headers } from 'next/headers'

export default async function NotFound() {
  const headerList = await headers()
  const host = headerList.get('host') || ''
  const isSauna = host.includes('thesaunabuild.com')

  if (isSauna) {
    return (
      <main className="min-h-screen bg-sauna-off-white text-sauna-charcoal flex items-center justify-center px-6">
        <div className="max-w-[480px] text-center">
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.15em] text-sauna-teal mb-4">
            404
          </p>
          <h1 className="font-sauna-display text-4xl md:text-5xl mb-4">
            Page not found
          </h1>
          <p className="font-sans text-sauna-text-secondary text-[1.05rem] leading-[1.85] mb-10">
            That page wandered off. Maybe it’s in a sauna somewhere.
          </p>
          <Link
            href="/"
            className="inline-block font-sans text-xs uppercase tracking-[0.12em] text-sauna-teal border-b border-sauna-teal/30 pb-0.5 hover:border-sauna-teal transition-colors duration-300"
          >
            Go home
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-portfolio-bg text-portfolio-text flex items-center justify-center px-6">
      <div className="max-w-[480px] text-center">
        <p className="font-mono text-[0.7rem] uppercase tracking-[0.15em] text-portfolio-accent mb-4">
          404
        </p>
        <h1 className="font-instrument text-4xl md:text-5xl tracking-[-0.02em] mb-4">
          Page not found
        </h1>
        <p className="font-sans text-portfolio-text-secondary text-[1.05rem] leading-[1.75] mb-10">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link
          href="/"
          className="inline-block font-sans text-xs uppercase tracking-[0.12em] text-portfolio-accent border-b border-portfolio-accent/30 pb-0.5 hover:border-portfolio-accent transition-colors duration-300"
        >
          Go home
        </Link>
      </div>
    </main>
  )
}
