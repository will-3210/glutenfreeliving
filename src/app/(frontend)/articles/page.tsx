import { getArticles, getCategories } from '@/lib/queries'
import ArticleCard from '@/components/ui/ArticleCard'
import Pagination from '@/components/ui/Pagination'
import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Articles & Guides',
  description:
    'Expert gluten-free guides, nutrition advice, product reviews, and tips for living your best gluten-free life.',
}

type Props = {
  searchParams: Promise<{ page?: string; category?: string }>
}

export default async function ArticlesPage({ searchParams }: Props) {
  const { page: pageStr, category } = await searchParams
  const page = parseInt(pageStr || '1')

  const [data, categories] = await Promise.all([
    getArticles({ page, limit: 12, category, sort: '-publishedAt' }),
    getCategories('articles'),
  ])

  const { docs: articles, totalPages, totalDocs } = data
  const [featuredArticle, ...restArticles] = articles

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="mb-10">
        <span className="text-xs font-semibold uppercase tracking-widest text-[var(--color-sage-600)] mb-2 block">
          The Library
        </span>
        <h1
          className="text-4xl font-bold text-stone-900 mb-3"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Articles & Guides
        </h1>
        <p className="text-stone-600 max-w-xl">
          Expert nutrition advice, shopping guides, and everything you need to thrive living
          gluten-free. {totalDocs} articles and counting.
        </p>
      </div>

      {/* Category filter tabs */}
      {categories.length > 0 && (
        <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-10 border-b border-stone-100">
          <Link
            href="/articles"
            className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              !category
                ? 'bg-[var(--color-sage-600)] text-white'
                : 'text-stone-600 hover:bg-stone-100'
            }`}
          >
            All
          </Link>
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/articles?category=${cat.slug}`}
              className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                category === cat.slug
                  ? 'bg-[var(--color-sage-600)] text-white'
                  : 'text-stone-600 hover:bg-stone-100'
              }`}
            >
              {cat.name}
            </Link>
          ))}
        </div>
      )}

      {articles.length === 0 ? (
        <div className="py-20 text-center">
          <p className="text-stone-500 mb-4">No articles found.</p>
          <Link
            href="/articles"
            className="px-5 py-2.5 bg-[var(--color-sage-600)] text-white rounded-lg text-sm font-medium"
          >
            View All Articles
          </Link>
        </div>
      ) : (
        <>
          {/* Featured article (first, full-width) */}
          {featuredArticle && page === 1 && (
            <div className="mb-12">
              <ArticleCard article={featuredArticle as never} variant="featured" priority />
            </div>
          )}

          {/* Article grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {(page === 1 ? restArticles : articles).map((article, i) => (
              <ArticleCard key={article.id} article={article as never} priority={i < 3} />
            ))}
          </div>

          <Pagination currentPage={page} totalPages={totalPages} basePath="/articles" />
        </>
      )}
    </div>
  )
}
