'use client'

import { useState, type FormEvent } from 'react'
import { cn } from '@/lib/utils'

interface ContactFormProps {
  site?: 'portfolio' | 'sauna-build'
}

export function ContactForm({ site = 'sauna-build' }: ContactFormProps) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('loading')
    setErrorMessage('')

    const formData = new FormData(e.currentTarget)
    const data = {
      firstName: formData.get('firstName') as string,
      lastName: formData.get('lastName') as string,
      email: formData.get('email') as string,
      message: formData.get('message') as string,
      site,
    }

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      if (!res.ok) throw new Error('Failed to send message')

      setStatus('success')
    } catch {
      setStatus('error')
      setErrorMessage('Something went wrong. Please try again.')
    }
  }

  if (status === 'success') {
    return (
      <div className="rounded-lg border border-green-200 bg-green-50 p-6 text-center">
        <p className="font-sans text-green-800">Thank you! Your message has been sent.</p>
      </div>
    )
  }

  const isPortfolio = site === 'portfolio'

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="firstName" className="mb-1.5 block font-mono text-xs uppercase tracking-wider opacity-60">
            First Name
          </label>
          <input
            id="firstName"
            name="firstName"
            type="text"
            required
            className={cn(
              'w-full rounded-md border px-4 py-2.5 font-sans text-sm',
              'focus:outline-none focus:ring-2',
              isPortfolio
                ? 'border-portfolio-border focus:ring-portfolio-accent/30'
                : 'border-sauna-light-gray focus:ring-sauna-teal/30',
            )}
          />
        </div>
        <div>
          <label htmlFor="lastName" className="mb-1.5 block font-mono text-xs uppercase tracking-wider opacity-60">
            Last Name
          </label>
          <input
            id="lastName"
            name="lastName"
            type="text"
            required
            className={cn(
              'w-full rounded-md border px-4 py-2.5 font-sans text-sm',
              'focus:outline-none focus:ring-2',
              isPortfolio
                ? 'border-portfolio-border focus:ring-portfolio-accent/30'
                : 'border-sauna-light-gray focus:ring-sauna-teal/30',
            )}
          />
        </div>
      </div>
      <div>
        <label htmlFor="email" className="mb-1.5 block font-mono text-xs uppercase tracking-wider opacity-60">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className={cn(
            'w-full rounded-md border px-4 py-2.5 font-sans text-sm',
            'focus:outline-none focus:ring-2',
            isPortfolio
              ? 'border-portfolio-border focus:ring-portfolio-accent/30'
              : 'border-sauna-light-gray focus:ring-sauna-teal/30',
          )}
        />
      </div>
      <div>
        <label htmlFor="message" className="mb-1.5 block font-mono text-xs uppercase tracking-wider opacity-60">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          className={cn(
            'w-full rounded-md border px-4 py-2.5 font-sans text-sm resize-y',
            'focus:outline-none focus:ring-2',
            isPortfolio
              ? 'border-portfolio-border focus:ring-portfolio-accent/30'
              : 'border-sauna-light-gray focus:ring-sauna-teal/30',
          )}
        />
      </div>
      {status === 'error' && (
        <p className="text-sm text-red-600">{errorMessage}</p>
      )}
      <button
        type="submit"
        disabled={status === 'loading'}
        className={cn(
          'rounded-full px-6 py-2.5 font-sans text-sm text-white',
          'transition-colors disabled:opacity-50',
          isPortfolio
            ? 'bg-portfolio-accent hover:bg-portfolio-accent/90'
            : 'bg-sauna-teal hover:bg-sauna-teal-bright',
        )}
      >
        {status === 'loading' ? 'Sending...' : 'Send Message'}
      </button>
    </form>
  )
}
