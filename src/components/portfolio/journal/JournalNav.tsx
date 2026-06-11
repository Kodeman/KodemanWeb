'use client'

import { useState, useEffect, useCallback } from 'react'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'

const navLinks = [
  { label: '§01 Argument', href: '/#argument', anchor: 'argument' },
  { label: '§02 Evidence', href: '/#evidence', anchor: 'evidence' },
  { label: '§03 Practice', href: '/#practice', anchor: 'practice' },
  { label: '§04 Writing', href: '/#writing', anchor: 'writing' },
  { label: '§05 Contact', href: '/#contact', anchor: 'contact' },
]

export function JournalNav() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()
  const onHome = pathname === '/' || pathname === '/portfolio'

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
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

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-journal-paper/90 backdrop-blur-md border-b border-journal-line-strong">
        <div className="max-w-[1100px] mx-auto px-6 flex items-center justify-between h-14">
          <a
            href="/"
            onClick={(e) => {
              setMobileOpen(false)
              if (!onHome) return
              e.preventDefault()
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
            className="font-mono text-[11px] font-semibold tracking-[0.22em] text-journal-ink"
          >
            KOCHAVER
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.anchor)}
                className="font-mono text-[10px] tracking-[0.14em] uppercase text-journal-ink-faint hover:text-journal-rubric transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
            <span className="flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] text-journal-green">
              <span className="w-[7px] h-[7px] rounded-full bg-journal-green animate-status-pulse" />
              AVAILABLE
            </span>
          </div>

          {/* Mobile: status dot + hamburger */}
          <div className="md:hidden flex items-center gap-4">
            <span className="w-[7px] h-[7px] rounded-full bg-journal-green animate-status-pulse" />
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="flex flex-col gap-1.5 p-2"
              aria-label="Toggle navigation menu"
            >
              <span
                className={cn(
                  'block w-5 h-[1.5px] bg-journal-ink transition-all duration-300',
                  mobileOpen && 'rotate-45 translate-y-[4.5px]',
                )}
              />
              <span
                className={cn(
                  'block w-5 h-[1.5px] bg-journal-ink transition-all duration-300',
                  mobileOpen && 'opacity-0',
                )}
              />
              <span
                className={cn(
                  'block w-5 h-[1.5px] bg-journal-ink transition-all duration-300',
                  mobileOpen && '-rotate-45 -translate-y-[4.5px]',
                )}
              />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div
        className={cn(
          'fixed inset-0 z-40 md:hidden transition-all duration-300',
          mobileOpen ? 'visible' : 'invisible',
        )}
      >
        <div
          className={cn(
            'absolute inset-0 bg-journal-ink/50 transition-opacity duration-300',
            mobileOpen ? 'opacity-100' : 'opacity-0',
          )}
          onClick={() => setMobileOpen(false)}
        />
        <div
          className={cn(
            'absolute top-0 right-0 h-full w-[280px] bg-journal-bright border-l border-journal-line-strong shadow-lg transition-transform duration-300',
            mobileOpen ? 'translate-x-0' : 'translate-x-full',
          )}
        >
          <div className="pt-24 px-8 flex flex-col gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.anchor)}
                className="font-mono text-xs uppercase tracking-[0.14em] text-journal-ink-soft hover:text-journal-rubric transition-colors duration-200"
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
