'use client'

import Link from 'next/link'

export function SaunaHero() {
  return (
    <section
      className="min-h-screen flex items-center"
      style={{
        background: 'linear-gradient(135deg, #8FADB8 0%, #9E7B8E 55%, #B07090 100%)',
      }}
    >
      <div className="w-full max-w-[1200px] mx-auto px-6 md:px-12">
        <div className="md:ml-[10%]">
          {/* Title — staggered fade-up */}
          <h1 className="font-sauna-display font-light text-white text-[48px] md:text-[72px] leading-[1.05]">
            <span
              className="block opacity-0 animate-sauna-fade-up"
              style={{ animationDelay: '0.1s', animationFillMode: 'forwards' }}
            >
              The
            </span>
            <span
              className="block opacity-0 animate-sauna-fade-up"
              style={{ animationDelay: '0.25s', animationFillMode: 'forwards' }}
            >
              Sauna
            </span>
            <span
              className="block opacity-0 animate-sauna-fade-up"
              style={{ animationDelay: '0.4s', animationFillMode: 'forwards' }}
            >
              Build
            </span>
          </h1>

          {/* Tagline */}
          <p
            className="font-sans text-[0.8rem] uppercase tracking-[0.15em] text-white/80 mt-6 opacity-0 animate-sauna-fade-up"
            style={{ animationDelay: '0.6s', animationFillMode: 'forwards' }}
          >
            ONE BOARD AT A TIME
          </p>

          {/* CTA */}
          <Link
            href="/sauna-build/posts"
            className="inline-block bg-white text-sauna-charcoal px-8 py-3 rounded-full font-sans text-sm mt-8 hover:shadow-lg transition-shadow opacity-0 animate-sauna-fade-up"
            style={{ animationDelay: '0.8s', animationFillMode: 'forwards' }}
          >
            Learn More
          </Link>
        </div>
      </div>
    </section>
  )
}
