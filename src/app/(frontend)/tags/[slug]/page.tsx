import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getPayloadClient } from '@/lib/payload'
import RecipeCard from '@/components/ui/RecipeCard'
import ArticleCard from '@/components/ui/ArticleCard'
import Pagination from '@/components/ui/Pagination'
import type { Metadata } from 'next'

type Props = {
  params: Promise<{ slug: string }>
  searchParams: Promise<{ page?: string; type?: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const payload = await getPayloadClient()
  const result = await payload.find({
    collection: 'tags',
    where: { slug: { equals: slug } },
    limit: 1,
  })
  const tag = result.docs[0]
  if (!tag) return { title: 'Tag Not Found' }
  return {
    title: `${tag.name} — Recipes & Articles`,
    description: `Browse all gluten-free recipes and articles tagged with "${tag.name}".`,
  }
}

export default async function TagPage({ params, searchParams }: Props) {
  const { slug } = await params
  const { page: pageStr, type = 'recipes' } = await searchParams
  const page = parseInt(pageStr || '1')

  const payload = await getPayloadClient()

  // Fetch the tag
  const tagResult = await payload.find({
    collection: 'tags',
    where: { slug: { equals: slug } },
    limit: 1,
  })
  const tag = tagResult.docs[0]
  if (!tag) notFound()

  // Fetch tagged content
  const [recipesData, articlesData] = await Promise.all([
    payload.find({
      collection: 'recipes',
      where: {
        _status: { equals: 'published' },
        'tags.slug': { equals: slug },
      },
      limit: type === 'recipes' ? 12 : 3,
      page: type === 'recipes' ? page : 1,
      sort: '-publishedAt',
      depth: 2,
    }),
    payload.find({
      collection: 'articles',
      where: {
        _status: { equals: 'published' },
        'tags.slug': { equals: slug },
      },
      limit: type === 'articles' ? 12 : 3,
      page: type === 'articles' ? page : 1,
      sort: '-publishedAt',
      depth: 2,
    }),
  ])

  const totalRecipes = recipesData.totalDocs
  const totalArticles = articlesData.totalDocs

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-stone-400 mb-8">
        <Link href="/" className="hover:text-stone-600">Home</Link>
        <span>/</span>
        <span className="text-stone-600">Tag: {tag.name}</span>
      </nav>

      {/* Header */}
      <div className="mb-10">
        <span className="text-xs font-semibold uppercase tracking-widest text-[var(--color-sage-600)] mb-2 block">
          Tag
        </span>
        <h1
          className="text-4xl font-bold text-stone-900 mb-3"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {tag.name}
        </h1>
        {tag.description && (
          <p className="text-stone-600 max-w-xl mb-2">{tag.description}</p>
        )}
        <p className="text-sm text-stone-400">
          {totalRecipes} recipe{totalRecipes !== 1 ? 's' : ''} ·{' '}
          {totalArticles} article{totalArticles !== 1 ? 's' : ''}
        </p>
      </div>

      {/* Type toggle */}
      <div className="flex gap-2 mb-8 border-b border-stone-100 pb-4">
        <Link
          href={`/tags/${slug}?type=recipes`}
          className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
            type === 'recipes'
              ? 'bg-[var(--color-sage-600)] text-white'
              : 'text-stone-600 hover:bg-stone-100'
          }`}
        >
          Recipes ({totalRecipes})
        </Link>
        <Link
          href={`/tags/${slug}?type=articles`}
          className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
            type === 'articles'
              ? 'bg-[var(--color-sage-600)] text-white'
              : 'text-stone-600 hover:bg-stone-100'
          }`}
        >
          Articles ({totalArticles})
        </Link>
      </div>

      {/* Content grid */}
      {type === 'recipes' && (
        <>
          {recipesData.docs.length === 0 ? (
            <p className="text-stone-500 py-12 text-center">No recipes with this tag yet.</p>
          ) : (
            <>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {recipesData.docs.map((recipe, i) => (
                  <RecipeCard key={recipe.id} recipe={recipe as never} priority={i < 4} />
                ))}
              </div>
              <div className="mt-12">
                <Pagination
                  currentPage={page}
                  totalPages={recipesData.totalPages}
                  basePath={`/tags/${slug}?type=recipes`}
                />
              </div>
            </>
          )}
        </>
      )}

      {type === 'articles' && (
        <>
          {articlesData.docs.length === 0 ? (
            <p className="text-stone-500 py-12 text-center">No articles with this tag yet.</p>
          ) : (
            <>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {articlesData.docs.map((article, i) => (
                  <ArticleCard key={article.id} article={article as never} priority={i < 3} />
                ))}
              </div>
              <div className="mt-12">
                <Pagination
                  currentPage={page}
                  totalPages={articlesData.totalPages}
                  basePath={`/tags/${slug}?type=articles`}
                />
              </div>
            </>
          )}
        </>
      )}
    </div>
  )
}
