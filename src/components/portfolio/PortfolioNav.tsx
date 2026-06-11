'use client'

import { useState, useEffect, useCallback } from 'react'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'

const navLinks = [
  { label: 'Argument', href: '/#argument', anchor: 'argument' },
  { label: 'Evidence', href: '/#evidence', anchor: 'evidence' },
  { label: 'Practice', href: '/#practice', anchor: 'practice' },
  { label: 'Writing', href: '/#writing', anchor: 'writing' },
  { label: 'Contact', href: '/#contact', anchor: 'contact' },
]

export function PortfolioNav() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()
  const onHome = pathname === '/' || pathname === '/portfolio'

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, anchor: string) => {
      setMobileOpen(false)
      if (!onHome) return
      const target = document.getElementById(anchor)
      if (target) {
        e.preventDefault()
        target.scrollIntoView({ behavior: 'smooth' })
      }
    },
    [onHome],
  )

  const handleBrandClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>) => {
      setMobileOpen(false)
      if (!onHome) return
      e.preventDefault()
      window.scrollTo({ top: 0, behavior: 'smooth' })
    },
    [onHome],
  )

  return (
    <>
      <nav
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          scrolled
            ? 'bg-white/95 backdrop-blur-md border-b border-portfolio-border'
            : 'bg-transparent',
        )}
      >
        <div className="max-w-[900px] mx-auto px-6 flex items-center justify-between h-16">
          <a
            href="/"
            onClick={handleBrandClick}
            className={cn(
              'font-instrument text-lg tracking-[-0.01em] transition-colors duration-300',
              scrolled ? 'text-portfolio-text' : 'text-portfolio-text-on-dark',
            )}
          >
            Kody Kochaver
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.anchor)}
                className={cn(
                  'font-sans text-xs uppercase tracking-wide transition-colors duration-300 hover:text-portfolio-accent',
                  scrolled
                    ? 'text-portfolio-text-secondary'
                    : 'text-portfolio-text-dimmed',
                )}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Mobile hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden flex flex-col gap-1.5 p-2"
            aria-label="Toggle navigation menu"
          >
            <span
              className={cn(
                'block w-5 h-[1.5px] transition-all duration-300',
                scrolled ? 'bg-portfolio-text' : 'bg-portfolio-text-on-dark',
                mobileOpen && 'rotate-45 translate-y-[4.5px]',
              )}
            />
            <span
              className={cn(
                'block w-5 h-[1.5px] transition-all duration-300',
                scrolled ? 'bg-portfolio-text' : 'bg-portfolio-text-on-dark',
                mobileOpen && 'opacity-0',
              )}
            />
            <span
              className={cn(
                'block w-5 h-[1.5px] transition-all duration-300',
                scrolled ? 'bg-portfolio-text' : 'bg-portfolio-text-on-dark',
                mobileOpen && '-rotate-45 -translate-y-[4.5px]',
              )}
            />
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div
        className={cn(
          'fixed inset-0 z-40 md:hidden transition-all duration-300',
          mobileOpen ? 'visible' : 'invisible',
        )}
      >
        {/* Backdrop */}
        <div
          className={cn(
            'absolute inset-0 bg-portfolio-dark/60 transition-opacity duration-300',
            mobileOpen ? 'opacity-100' : 'opacity-0',
          )}
          onClick={() => setMobileOpen(false)}
        />

        {/* Drawer panel */}
        <div
          className={cn(
            'absolute top-0 right-0 h-full w-[280px] bg-white shadow-lg transition-transform duration-300',
            mobileOpen ? 'translate-x-0' : 'translate-x-full',
          )}
        >
          <div className="pt-24 px-8 flex flex-col gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.anchor)}
                className="font-sans text-sm uppercase tracking-wide text-portfolio-text-secondary hover:text-portfolio-accent transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
