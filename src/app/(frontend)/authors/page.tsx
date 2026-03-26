import { getPayloadClient } from '@/lib/payload'
import Image from 'next/image'
import Link from 'next/link'
import { Instagram, Twitter, Globe } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Our Authors & Contributors',
  description:
    'Meet the dietitians, chefs, and food writers behind GlutenFreeLiving.',
}

export default async function AuthorsPage() {
  const payload = await getPayloadClient()
  const result = await payload.find({
    collection: 'authors',
    depth: 1,
    sort: 'name',
    limit: 100,
  })
  const authors = result.docs

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-12 text-center">
        <span className="text-xs font-semibold uppercase tracking-widest text-[var(--color-sage-600)] mb-3 block">
          The Team
        </span>
        <h1
          className="text-4xl font-bold text-stone-900 mb-4"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Our Authors & Contributors
        </h1>
        <p className="text-stone-600 max-w-xl mx-auto">
          Every piece of content on GlutenFreeLiving is created by real people living
          gluten-free — dietitians, chefs, and passionate home cooks.
        </p>
      </div>

      {authors.length === 0 ? (
        <p className="text-center text-stone-500">No authors found.</p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {authors.map((author) => {
            const avatarUrl =
              typeof author.avatar === 'object'
                ? (author.avatar as Record<string, unknown>)?.url as string
                : null

            return (
              <Link
                key={author.id}
                href={`/authors/${author.slug}`}
                className="group bg-white border border-stone-200 rounded-2xl p-6 text-center hover:border-[var(--color-sage-300)] hover:shadow-md transition-all"
              >
                <div className="relative w-20 h-20 rounded-full overflow-hidden mx-auto mb-4 bg-[var(--color-sage-100)]">
                  {avatarUrl ? (
                    <Image src={avatarUrl} alt={author.name} fill className="object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-2xl font-bold text-[var(--color-sage-600)]">
                      {author.name.charAt(0)}
                    </div>
                  )}
                </div>
                <h2
                  className="font-semibold text-stone-900 group-hover:text-[var(--color-sage-700)] transition-colors mb-1"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {author.name}
                </h2>
                {author.title && (
                  <p className="text-xs text-stone-500 mb-1">{author.title}</p>
                )}
                {author.credentials && (
                  <p className="text-xs font-medium text-[var(--color-sage-600)]">
                    {author.credentials}
                  </p>
                )}
                {author.social && (
                  <div className="flex items-center justify-center gap-2 mt-3">
                    {author.social.instagram && (
                      <span className="w-6 h-6 text-stone-400">
                        <Instagram className="w-4 h-4" />
                      </span>
                    )}
                    {author.social.twitter && (
                      <span className="w-6 h-6 text-stone-400">
                        <Twitter className="w-4 h-4" />
                      </span>
                    )}
                    {author.social.website && (
                      <span className="w-6 h-6 text-stone-400">
                        <Globe className="w-4 h-4" />
                      </span>
                    )}
                  </div>
                )}
              </Link>
            )
          })}
        </div>
      )}
    </div>
  )
}
