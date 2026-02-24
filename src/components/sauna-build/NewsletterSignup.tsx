'use client'

import { useState, type FormEvent } from 'react'

export function NewsletterSignup() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'success'>('idle')

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    // Newsletter integration placeholder
    setStatus('success')
    setEmail('')
  }

  return (
    <section className="bg-sauna-dark py-16 px-6">
      <div className="max-w-lg mx-auto text-center">
        <h2 className="font-dm-serif text-2xl text-[#FAF6F0]">Join the Journey</h2>
        <p className="font-sans text-sm text-[#FAF6F0]/70 mt-2 mb-6">
          Get updates on the build, recovery insights, and community stories delivered to your inbox.
        </p>
        {status === 'success' ? (
          <p className="font-sans text-sm text-sauna-accent">
            Thank you for subscribing! Stay tuned.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="flex gap-3">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              className="bg-white/10 border border-white/20 text-white px-4 py-2.5 rounded flex-1 font-sans text-sm placeholder:text-white/40 focus:outline-none focus:border-sauna-accent transition-colors"
            />
            <button
              type="submit"
              className="bg-sauna-accent text-white px-6 py-2.5 rounded font-mono text-xs uppercase tracking-wider hover:bg-sauna-accent-hover transition-colors"
            >
              Subscribe
            </button>
          </form>
        )}
      </div>
    </section>
  )
}
