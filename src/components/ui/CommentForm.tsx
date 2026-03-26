'use client'

import { useState } from 'react'
import StarRating from './StarRating'

type Props = {
  recipeId?: string
  articleId?: string
  hasRating?: boolean
}

export default function CommentForm({ recipeId, articleId, hasRating = false }: Props) {
  const [form, setForm] = useState({ name: '', email: '', content: '', rating: 0 })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')
  const [hoverRating, setHoverRating] = useState(0)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    try {
      const res = await fetch('/api/comments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          authorName: form.name,
          authorEmail: form.email,
          content: form.content,
          rating: hasRating && form.rating > 0 ? form.rating : undefined,
          recipeId,
          articleId,
        }),
      })
      const data = await res.json()
      if (res.ok) {
        setStatus('success')
        setMessage(data.message)
        setForm({ name: '', email: '', content: '', rating: 0 })
      } else {
        setStatus('error')
        setMessage(data.error || 'Something went wrong.')
      }
    } catch {
      setStatus('error')
      setMessage('Something went wrong. Please try again.')
    }
  }

  const displayRating = hoverRating || form.rating

  return (
    <div className="bg-[var(--color-sage-50)] rounded-2xl p-6 lg:p-8">
      <h3
        className="text-xl font-bold text-stone-900 mb-6"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        {hasRating ? 'Rate & Review' : 'Leave a Comment'}
      </h3>

      {status === 'success' ? (
        <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-green-800 text-sm">
          ✓ {message}
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {hasRating && (
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-2">Your Rating</label>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setForm((f) => ({ ...f, rating: star }))}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    className="text-2xl transition-transform hover:scale-110 focus:outline-none"
                    aria-label={`Rate ${star} star${star !== 1 ? 's' : ''}`}
                  >
                    <span className={displayRating >= star ? 'text-amber-400' : 'text-stone-300'}>
                      ★
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="comment-name" className="block text-sm font-medium text-stone-700 mb-1.5">
                Name <span className="text-red-500">*</span>
              </label>
              <input
                id="comment-name"
                type="text"
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                required
                className="w-full px-3.5 py-2.5 border border-stone-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[var(--color-sage-400)]"
                placeholder="Your name"
              />
            </div>
            <div>
              <label htmlFor="comment-email" className="block text-sm font-medium text-stone-700 mb-1.5">
                Email <span className="text-red-500">*</span>
              </label>
              <input
                id="comment-email"
                type="email"
                value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                required
                className="w-full px-3.5 py-2.5 border border-stone-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[var(--color-sage-400)]"
                placeholder="your@email.com (not shown publicly)"
              />
            </div>
          </div>

          <div>
            <label htmlFor="comment-content" className="block text-sm font-medium text-stone-700 mb-1.5">
              Comment <span className="text-red-500">*</span>
            </label>
            <textarea
              id="comment-content"
              value={form.content}
              onChange={(e) => setForm((f) => ({ ...f, content: e.target.value }))}
              required
              rows={4}
              className="w-full px-3.5 py-2.5 border border-stone-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[var(--color-sage-400)] resize-none"
              placeholder="Share your thoughts, tips, or modifications…"
            />
          </div>

          {status === 'error' && (
            <p className="text-sm text-red-600">{message}</p>
          )}

          <button
            type="submit"
            disabled={status === 'loading'}
            className="px-6 py-2.5 bg-[var(--color-sage-600)] text-white text-sm font-semibold rounded-lg hover:bg-[var(--color-sage-700)] disabled:opacity-60 transition-colors"
          >
            {status === 'loading' ? 'Submitting…' : 'Submit Comment'}
          </button>

          <p className="text-xs text-stone-400">
            Comments are moderated and will appear after review.
          </p>
        </form>
      )}
    </div>
  )
}
