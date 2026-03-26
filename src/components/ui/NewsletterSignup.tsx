'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'
import { Mail, Leaf } from 'lucide-react'

type Props = {
  source?: string
  headline?: string
  subtext?: string
  buttonLabel?: string
  variant?: 'default' | 'inline' | 'banner'
  className?: string
}

export default function NewsletterSignup({
  source = 'footer',
  headline = 'Join 50,000+ Gluten-Free Foodies',
  subtext = 'Get weekly recipes, shopping guides, and nutrition tips — free.',
  buttonLabel = 'Subscribe Free',
  variant = 'default',
  className,
}: Props) {
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    setStatus('loading')
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, name, source }),
      })
      const data = await res.json()
      if (res.ok) {
        setStatus('success')
        setMessage(data.message || 'Thank you for subscribing!')
        setEmail('')
        setName('')
      } else {
        setStatus('error')
        setMessage(data.error || 'Something went wrong. Please try again.')
      }
    } catch {
      setStatus('error')
      setMessage('Something went wrong. Please try again.')
    }
  }

  if (variant === 'inline') {
    return (
      <div className={cn('bg-[var(--color-sage-50)] rounded-xl p-6', className)}>
        <div className="flex items-center gap-2 mb-3">
          <Leaf className="w-4 h-4 text-[var(--color-sage-600)]" />
          <span className="text-sm font-semibold text-[var(--color-sage-800)]">{headline}</span>
        </div>
        <p className="text-sm text-stone-600 mb-4">{subtext}</p>
        {status === 'success' ? (
          <p className="text-sm font-medium text-[var(--color-sage-700)]">✓ {message}</p>
        ) : (
          <form onSubmit={handleSubmit} className="flex gap-2">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              required
              className="flex-1 min-w-0 px-3 py-2 text-sm border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-sage-400)]"
            />
            <button
              type="submit"
              disabled={status === 'loading'}
              className="px-4 py-2 bg-[var(--color-sage-600)] text-white text-sm font-medium rounded-lg hover:bg-[var(--color-sage-700)] disabled:opacity-60 transition-colors whitespace-nowrap"
            >
              {status === 'loading' ? '…' : buttonLabel}
            </button>
          </form>
        )}
        {status === 'error' && (
          <p className="text-xs text-red-600 mt-2">{message}</p>
        )}
      </div>
    )
  }

  if (variant === 'banner') {
    return (
      <section
        className={cn(
          'bg-[var(--color-sage-700)] text-white rounded-2xl px-8 py-12 text-center',
          className
        )}
      >
        <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-4">
          <Mail className="w-6 h-6 text-white" />
        </div>
        <h2
          className="text-3xl font-bold mb-3"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {headline}
        </h2>
        <p className="text-[var(--color-sage-200)] mb-8 max-w-md mx-auto">{subtext}</p>
        {status === 'success' ? (
          <p className="text-lg font-medium text-[var(--color-sage-200)]">✓ {message}</p>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          >
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="First name"
              className="flex-1 px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/40 text-sm"
            />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              required
              className="flex-[2] px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/40 text-sm"
            />
            <button
              type="submit"
              disabled={status === 'loading'}
              className="px-6 py-3 bg-white text-[var(--color-sage-800)] font-semibold rounded-xl hover:bg-[var(--color-sage-100)] disabled:opacity-60 transition-colors text-sm whitespace-nowrap"
            >
              {status === 'loading' ? 'Subscribing…' : buttonLabel}
            </button>
          </form>
        )}
        {status === 'error' && (
          <p className="text-sm text-red-300 mt-3">{message}</p>
        )}
      </section>
    )
  }

  // Default
  return (
    <div className={cn('', className)}>
      <h3
        className="text-xl font-bold text-stone-900 mb-2"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        {headline}
      </h3>
      <p className="text-sm text-stone-600 mb-4">{subtext}</p>
      {status === 'success' ? (
        <p className="text-sm font-medium text-[var(--color-sage-700)]">✓ {message}</p>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            required
            className="w-full px-4 py-2.5 border border-stone-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-sage-400)]"
          />
          <button
            type="submit"
            disabled={status === 'loading'}
            className="w-full py-2.5 bg-[var(--color-sage-600)] text-white text-sm font-semibold rounded-lg hover:bg-[var(--color-sage-700)] disabled:opacity-60 transition-colors"
          >
            {status === 'loading' ? 'Subscribing…' : buttonLabel}
          </button>
        </form>
      )}
      {status === 'error' && (
        <p className="text-xs text-red-600 mt-2">{message}</p>
      )}
    </div>
  )
}
