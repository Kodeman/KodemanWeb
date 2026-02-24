'use client'

import { useState } from 'react'
import Link from 'next/link'

const navLinks = [
  { label: 'Posts', href: '/sauna-build/posts' },
  { label: 'Connect', href: '/sauna-build/community' },
  { label: 'Follow', href: '/sauna-build/contact' },
]

export function SaunaNav() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="bg-sauna-dark py-4 px-6">
      <div className="flex items-center justify-between max-w-[1200px] mx-auto">
        <Link href="/sauna-build" className="font-dm-serif text-xl text-[#FAF6F0]">
          The Sauna Build
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-sans text-sm text-[#FAF6F0]/80 hover:text-sauna-accent transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-[#FAF6F0] p-1"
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

      {/* Mobile drawer */}
      {isOpen && (
        <div className="md:hidden bg-sauna-dark border-t border-white/10 mt-4 pt-4 pb-2">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block py-3 px-2 font-sans text-sm text-[#FAF6F0]/80 hover:text-sauna-accent transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  )
}
