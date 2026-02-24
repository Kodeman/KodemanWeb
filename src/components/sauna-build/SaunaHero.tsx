import Link from 'next/link'

export function SaunaHero() {
  return (
    <section className="bg-sauna-dark min-h-[60vh] flex items-center justify-center">
      <div className="text-center px-6">
        <h1 className="font-dm-serif text-5xl md:text-6xl text-[#FAF6F0]">
          The Sauna Build
        </h1>
        <p className="font-mono text-[0.7rem] uppercase tracking-[0.15em] text-sauna-accent mt-4">
          ONE BOARD AT A TIME
        </p>
        <Link
          href="/sauna-build/posts"
          className="inline-block border border-[#FAF6F0]/30 text-[#FAF6F0] px-6 py-2.5 rounded font-sans text-sm mt-8 hover:bg-sauna-accent hover:border-sauna-accent transition-all"
        >
          Learn More
        </Link>
      </div>
    </section>
  )
}
