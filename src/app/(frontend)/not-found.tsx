import Link from 'next/link'
import { ChefHat } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="text-center max-w-lg">
        <div className="w-20 h-20 rounded-full bg-[var(--color-sage-100)] flex items-center justify-center mx-auto mb-6">
          <ChefHat className="w-10 h-10 text-[var(--color-sage-400)]" />
        </div>
        <h1
          className="text-6xl font-bold text-stone-900 mb-3"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          404
        </h1>
        <h2 className="text-2xl font-semibold text-stone-700 mb-4">
          This page seems to have gone gluten-free
        </h2>
        <p className="text-stone-500 mb-8 leading-relaxed">
          The page you&apos;re looking for doesn&apos;t exist or has been moved. Let&apos;s get you
          back to something delicious.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/"
            className="px-6 py-3 bg-[var(--color-sage-600)] text-white font-semibold rounded-xl hover:bg-[var(--color-sage-700)] transition-colors"
          >
            Back to Home
          </Link>
          <Link
            href="/recipes"
            className="px-6 py-3 border border-stone-300 text-stone-700 font-semibold rounded-xl hover:bg-stone-50 transition-colors"
          >
            Browse Recipes
          </Link>
        </div>

        {/* Quick links */}
        <div className="mt-10 pt-8 border-t border-stone-100">
          <p className="text-sm text-stone-400 mb-4">Popular pages:</p>
          <div className="flex flex-wrap gap-3 justify-center">
            {[
              { label: 'Breakfast Recipes', href: '/recipes/category/breakfast' },
              { label: 'Beginner\'s Guide', href: '/articles' },
              { label: 'About Us', href: '/about' },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-3 py-1.5 rounded-full border border-stone-200 text-sm text-stone-500 hover:border-[var(--color-sage-300)] hover:text-[var(--color-sage-700)] transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
