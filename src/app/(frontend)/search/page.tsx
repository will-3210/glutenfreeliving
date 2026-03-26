import { searchContent } from '@/lib/queries'
import RecipeCard from '@/components/ui/RecipeCard'
import ArticleCard from '@/components/ui/ArticleCard'
import Link from 'next/link'
import { Search } from 'lucide-react'
import type { Metadata } from 'next'

type Props = { searchParams: Promise<{ q?: string }> }

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const { q } = await searchParams
  return {
    title: q ? `Search: "${q}"` : 'Search',
    description: 'Search recipes, articles, and guides on GlutenFreeLiving.',
    robots: { index: false },
  }
}

export default async function SearchPage({ searchParams }: Props) {
  const { q } = await searchParams
  const query = q?.trim() || ''

  const results = query.length >= 2 ? await searchContent(query) : null

  const totalResults = (results?.recipes.length || 0) + (results?.articles.length || 0)

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-10">
        <h1
          className="text-4xl font-bold text-stone-900 mb-6"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Search
        </h1>

        {/* Search form */}
        <form action="/search" method="get">
          <div className="relative max-w-2xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-400" />
            <input
              type="search"
              name="q"
              defaultValue={query}
              placeholder="Search recipes, articles, ingredients…"
              className="w-full pl-12 pr-4 py-3.5 text-base border border-stone-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-[var(--color-sage-400)] focus:border-transparent shadow-sm"
              autoFocus
            />
          </div>
        </form>
      </div>

      {!query && (
        <div className="text-center py-16 text-stone-400">
          <Search className="w-12 h-12 mx-auto mb-4 opacity-30" />
          <p className="text-lg">Enter a search term to find recipes and articles.</p>
        </div>
      )}

      {query && query.length < 2 && (
        <p className="text-stone-500">Please enter at least 2 characters.</p>
      )}

      {results && query.length >= 2 && (
        <>
          <p className="text-sm text-stone-500 mb-8">
            {totalResults === 0
              ? `No results for "${query}"`
              : `${totalResults} result${totalResults !== 1 ? 's' : ''} for "${query}"`}
          </p>

          {results.recipes.length > 0 && (
            <section className="mb-12">
              <div className="flex items-center justify-between mb-5">
                <h2
                  className="text-xl font-bold text-stone-900"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Recipes ({results.recipes.length})
                </h2>
                <Link
                  href="/recipes"
                  className="text-sm text-[var(--color-sage-600)] hover:underline"
                >
                  Browse all recipes
                </Link>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {results.recipes.map((recipe) => (
                  <RecipeCard key={recipe.id} recipe={recipe as never} />
                ))}
              </div>
            </section>
          )}

          {results.articles.length > 0 && (
            <section className="mb-12">
              <div className="flex items-center justify-between mb-5">
                <h2
                  className="text-xl font-bold text-stone-900"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Articles ({results.articles.length})
                </h2>
                <Link
                  href="/articles"
                  className="text-sm text-[var(--color-sage-600)] hover:underline"
                >
                  Browse all articles
                </Link>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {results.articles.map((article) => (
                  <ArticleCard key={article.id} article={article as never} />
                ))}
              </div>
            </section>
          )}

          {totalResults === 0 && (
            <div className="py-12 text-center">
              <p className="text-stone-500 mb-6">
                No results found. Try a different search term or browse by category.
              </p>
              <div className="flex flex-wrap gap-3 justify-center">
                <Link
                  href="/recipes"
                  className="px-5 py-2.5 bg-[var(--color-sage-600)] text-white rounded-lg text-sm font-medium hover:bg-[var(--color-sage-700)]"
                >
                  Browse Recipes
                </Link>
                <Link
                  href="/articles"
                  className="px-5 py-2.5 border border-stone-300 text-stone-700 rounded-lg text-sm font-medium hover:bg-stone-50"
                >
                  Browse Articles
                </Link>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  )
}
