'use client'

import { useState } from 'react'
import { Mail, MessageSquare, Clock } from 'lucide-react'

const SUBJECTS = [
  'General enquiry',
  'Recipe question',
  'Content correction',
  'Advertising & partnerships',
  'Press & media',
  'Technical issue',
  'Other',
]

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    // In production connect to a form service (Resend, Formspree, etc.)
    // For now simulate success after short delay
    await new Promise((r) => setTimeout(r, 800))
    setStatus('success')
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Header */}
      <div className="mb-12">
        <span className="text-xs font-semibold uppercase tracking-widest text-[var(--color-sage-600)] mb-3 block">
          Get in touch
        </span>
        <h1
          className="text-4xl font-bold text-stone-900 mb-4"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Contact Us
        </h1>
        <p className="text-stone-600 max-w-xl">
          Have a question about a recipe, spotted an error, or want to work with us? We read every
          message and aim to reply within 2 business days.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-12">
        {/* Form */}
        <div className="lg:col-span-2">
          {status === 'success' ? (
            <div className="bg-[var(--color-sage-50)] border border-[var(--color-sage-200)] rounded-2xl p-10 text-center">
              <div className="w-14 h-14 rounded-full bg-[var(--color-sage-100)] flex items-center justify-center mx-auto mb-5">
                <MessageSquare className="w-7 h-7 text-[var(--color-sage-600)]" />
              </div>
              <h2
                className="text-2xl font-bold text-stone-900 mb-3"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Message sent!
              </h2>
              <p className="text-stone-600">
                Thank you for reaching out. We&apos;ll get back to you at{' '}
                <strong>{form.email}</strong> within 2 business days.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-stone-700 mb-1.5"
                  >
                    Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    placeholder="Your name"
                    className="w-full px-4 py-2.5 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-sage-400)] bg-white"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-stone-700 mb-1.5"
                  >
                    Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    placeholder="your@email.com"
                    className="w-full px-4 py-2.5 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-sage-400)] bg-white"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-sm font-medium text-stone-700 mb-1.5"
                >
                  Subject <span className="text-red-500">*</span>
                </label>
                <select
                  id="contact-subject"
                  required
                  value={form.subject}
                  onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
                  className="w-full px-4 py-2.5 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-sage-400)] bg-white"
                >
                  <option value="">Select a subject…</option>
                  {SUBJECTS.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-stone-700 mb-1.5"
                >
                  Message <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={6}
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  placeholder="Tell us what's on your mind…"
                  className="w-full px-4 py-2.5 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-sage-400)] bg-white resize-none"
                />
              </div>

              {status === 'error' && (
                <p className="text-sm text-red-600">{errorMsg}</p>
              )}

              <button
                type="submit"
                disabled={status === 'loading'}
                className="px-7 py-3 bg-[var(--color-sage-600)] text-white font-semibold rounded-xl hover:bg-[var(--color-sage-700)] disabled:opacity-60 transition-colors"
              >
                {status === 'loading' ? 'Sending…' : 'Send Message'}
              </button>
            </form>
          )}
        </div>

        {/* Info sidebar */}
        <aside className="space-y-6">
          <div className="bg-[var(--color-sage-50)] rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-xl bg-[var(--color-sage-100)] flex items-center justify-center">
                <Mail className="w-4 h-4 text-[var(--color-sage-600)]" />
              </div>
              <h3 className="font-semibold text-stone-900">Email</h3>
            </div>
            <p className="text-sm text-stone-600">
              <a
                href="mailto:hello@glutenfreeliving.com"
                className="text-[var(--color-sage-700)] hover:underline"
              >
                hello@glutenfreeliving.com
              </a>
            </p>
          </div>

          <div className="bg-[var(--color-sage-50)] rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-xl bg-[var(--color-sage-100)] flex items-center justify-center">
                <Clock className="w-4 h-4 text-[var(--color-sage-600)]" />
              </div>
              <h3 className="font-semibold text-stone-900">Response time</h3>
            </div>
            <p className="text-sm text-stone-600">
              We aim to reply to all messages within 2 business days. For urgent matters please
              email us directly.
            </p>
          </div>

          <div className="border border-stone-200 rounded-2xl p-6">
            <h3 className="font-semibold text-stone-900 mb-3">Common questions</h3>
            <ul className="space-y-2">
              {[
                { q: 'Recipe corrections', href: '/contact' },
                { q: 'Advertising enquiries', href: '/advertise' },
                { q: 'Write for us', href: '/contact' },
                { q: 'Privacy concerns', href: '/privacy-policy' },
              ].map((item) => (
                <li key={item.q}>
                  <a
                    href={item.href}
                    className="text-sm text-[var(--color-sage-700)] hover:underline"
                  >
                    → {item.q}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  )
}
