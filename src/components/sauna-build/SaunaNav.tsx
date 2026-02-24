'use client'

import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { cn } from '@/lib/utils'

const navLinks = [
  { label: 'Posts', href: '/sauna-build/posts' },
  { label: 'Connect', href: '/sauna-build/connect' },
  { label: 'Follow', href: '/sauna-build/follow' },
]

export function SaunaNav() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  // Close mobile drawer on route change
  useEffect(() => {
    setIsOpen(false)
  }, [pathname])

  // Prevent body scroll when drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  function isActive(href: string) {
    return pathname === href || pathname.startsWith(href + '/')
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[rgba(74,74,74,0.85)] backdrop-blur-md">
      <div className="flex items-center justify-between max-w-[1200px] mx-auto px-6 py-3">
        {/* Logo: stacked 3 lines */}
        <Link href="/sauna-build" className="font-sauna-display font-light text-white leading-[1.1]">
          <span className="block text-[0.85rem] tracking-[0.05em]">The</span>
          <span className="block text-[0.85rem] tracking-[0.05em]">Sauna</span>
          <span className="block text-[0.85rem] tracking-[0.05em]">Build</span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-2">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'font-sans text-[0.8rem] uppercase tracking-[0.1em] transition-colors px-5 py-1.5',
                isActive(link.href)
                  ? 'bg-sauna-teal-bright text-white rounded-full'
                  : 'text-white/80 hover:text-white',
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white p-1"
          aria-label="Toggle menu"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {isOpen ? (
              <>
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </>
            ) : (
              <>
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </>
            )}
          </svg>
        </button>
      </div>

      {/* Mobile drawer from right */}
      {isOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/40 z-40 md:hidden"
            onClick={() => setIsOpen(false)}
          />
          {/* Drawer */}
          <div className="fixed top-0 right-0 h-full w-[280px] bg-[rgba(74,74,74,0.95)] backdrop-blur-lg z-50 md:hidden flex flex-col pt-20 px-6">
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 text-white p-2"
              aria-label="Close menu"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'block py-4 font-sans text-sm uppercase tracking-[0.1em] transition-colors border-b border-white/10',
                  isActive(link.href)
                    ? 'text-sauna-teal-bright'
                    : 'text-white/80 hover:text-white',
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </>
      )}
    </nav>
  )
}
