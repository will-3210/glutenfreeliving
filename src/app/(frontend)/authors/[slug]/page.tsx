import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { getAuthorBySlug, getRecipes, getArticles } from '@/lib/queries'
import { getPayloadClient } from '@/lib/payload'
import RecipeCard from '@/components/ui/RecipeCard'
import ArticleCard from '@/components/ui/ArticleCard'
import RichText from '@/components/ui/RichText'
import { Instagram, Twitter, Globe, Youtube, ExternalLink } from 'lucide-react'
import type { Metadata } from 'next'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const author = await getAuthorBySlug(slug)
  if (!author) return { title: 'Author Not Found' }
  return {
    title: `${author.name} — GlutenFreeLiving`,
    description: `Recipes and articles by ${author.name}${author.title ? `, ${author.title}` : ''}.`,
  }
}

export default async function AuthorPage({ params }: Props) {
  const { slug } = await params
  const author = await getAuthorBySlug(slug)
  if (!author) notFound()

  const payload = await getPayloadClient()

  // Get this author's recipes and articles
  const [recipesData, articlesData] = await Promise.all([
    payload.find({
      collection: 'recipes',
      where: {
        _status: { equals: 'published' },
        author: { equals: author.id },
      },
      limit: 6,
      sort: '-publishedAt',
      depth: 2,
    }),
    payload.find({
      collection: 'articles',
      where: {
        _status: { equals: 'published' },
        author: { equals: author.id },
      },
      limit: 6,
      sort: '-publishedAt',
      depth: 2,
    }),
  ])

  const avatarUrl =
    typeof author.avatar === 'object'
      ? (author.avatar as Record<string, unknown>)?.url as string
      : null

  const SOCIALS = [
    { key: 'instagram', icon: Instagram, label: 'Instagram', prefix: 'https://instagram.com/' },
    { key: 'twitter', icon: Twitter, label: 'Twitter', prefix: 'https://twitter.com/' },
    { key: 'youtube', icon: Youtube, label: 'YouTube', prefix: '' },
    { key: 'website', icon: Globe, label: 'Website', prefix: '' },
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-stone-400 mb-8">
        <Link href="/authors" className="hover:text-stone-600">Authors</Link>
        <span>/</span>
        <span className="text-stone-600">{author.name}</span>
      </nav>

      {/* Author header */}
      <div className="flex flex-col sm:flex-row gap-8 items-start mb-14 pb-14 border-b border-stone-100">
        <div className="relative w-24 h-24 sm:w-32 sm:h-32 rounded-full overflow-hidden bg-[var(--color-sage-100)] shrink-0">
          {avatarUrl ? (
            <Image src={avatarUrl} alt={author.name} fill className="object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-4xl font-bold text-[var(--color-sage-600)]">
              {author.name.charAt(0)}
            </div>
          )}
        </div>
        <div className="flex-1">
          <h1
            className="text-3xl sm:text-4xl font-bold text-stone-900 mb-1"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {author.name}
          </h1>
          <div className="flex items-center gap-3 mb-4">
            {author.title && (
              <span className="text-stone-500">{author.title}</span>
            )}
            {author.credentials && (
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-[var(--color-sage-100)] text-[var(--color-sage-700)]">
                {author.credentials}
              </span>
            )}
          </div>

          {author.bio && (
            <div className="text-stone-600 leading-relaxed mb-5 max-w-2xl">
              <RichText content={author.bio as never} />
            </div>
          )}

          {/* Social links */}
          {author.social && (
            <div className="flex items-center gap-3">
              {SOCIALS.map(({ key, icon: Icon, label, prefix }) => {
                const handle = (author.social as Record<string, string>)?.[key]
                if (!handle) return null
                const href = prefix ? `${prefix}${handle}` : handle
                return (
                  <a
                    key={key}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-stone-200 text-stone-500 hover:text-[var(--color-sage-600)] hover:border-[var(--color-sage-300)] text-sm transition-colors"
                  >
                    <Icon className="w-4 h-4" />
                    <span className="hidden sm:inline">{label}</span>
                  </a>
                )
              })}
            </div>
          )}
        </div>

        {/* Stats */}
        <div className="flex sm:flex-col gap-6 sm:gap-4 sm:text-right shrink-0">
          <div>
            <div className="text-2xl font-bold text-stone-900">{recipesData.totalDocs}</div>
            <div className="text-xs text-stone-400 uppercase tracking-wide">Recipes</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-stone-900">{articlesData.totalDocs}</div>
            <div className="text-xs text-stone-400 uppercase tracking-wide">Articles</div>
          </div>
        </div>
      </div>

      {/* Recipes */}
      {recipesData.docs.length > 0 && (
        <section className="mb-16">
          <div className="flex items-center justify-between mb-6">
            <h2
              className="text-2xl font-bold text-stone-900"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Recipes by {author.name}
            </h2>
            {recipesData.totalDocs > 6 && (
              <Link
                href={`/recipes?author=${author.slug}`}
                className="text-sm text-[var(--color-sage-600)] hover:underline"
              >
                View all {recipesData.totalDocs}
              </Link>
            )}
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {recipesData.docs.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe as never} />
            ))}
          </div>
        </section>
      )}

      {/* Articles */}
      {articlesData.docs.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2
              className="text-2xl font-bold text-stone-900"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Articles by {author.name}
            </h2>
            {articlesData.totalDocs > 6 && (
              <Link
                href={`/articles?author=${author.slug}`}
                className="text-sm text-[var(--color-sage-600)] hover:underline"
              >
                View all {articlesData.totalDocs}
              </Link>
            )}
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {articlesData.docs.map((article) => (
              <ArticleCard key={article.id} article={article as never} />
            ))}
          </div>
        </section>
      )}

      {recipesData.docs.length === 0 && articlesData.docs.length === 0 && (
        <div className="py-16 text-center text-stone-500">
          <p>No published content yet from this author.</p>
        </div>
      )}
    </div>
  )
}
