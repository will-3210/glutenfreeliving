import { notFound } from 'next/navigation'
import { getRecipes, getCategoryBySlug, getCategories } from '@/lib/queries'
import RecipeCard from '@/components/ui/RecipeCard'
import Pagination from '@/components/ui/Pagination'
import Link from 'next/link'
import type { Metadata } from 'next'

type Props = {
  params: Promise<{ slug: string }>
  searchParams: Promise<{ page?: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const category = await getCategoryBySlug(slug)
  if (!category) return { title: 'Category Not Found' }
  return {
    title: `${category.name} Recipes`,
    description:
      category.description ||
      `Browse all gluten-free ${category.name.toLowerCase()} recipes on GlutenFreeLiving.`,
  }
}

export default async function RecipeCategoryPage({ params, searchParams }: Props) {
  const { slug } = await params
  const { page: pageStr } = await searchParams
  const page = parseInt(pageStr || '1')

  const [category, allCategories] = await Promise.all([
    getCategoryBySlug(slug),
    getCategories('recipes'),
  ])

  if (!category) notFound()

  const data = await getRecipes({ page, limit: 12, category: slug, sort: '-publishedAt' })
  const { docs: recipes, totalPages, totalDocs } = data

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-stone-400 mb-8" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-stone-600">Home</Link>
        <span>/</span>
        <Link href="/recipes" className="hover:text-stone-600">Recipes</Link>
        <span>/</span>
        <span className="text-stone-600">{category.name}</span>
      </nav>

      {/* Header */}
      <div className="mb-10">
        <span className="text-xs font-semibold uppercase tracking-widest text-[var(--color-sage-600)] mb-2 block">
          Category
        </span>
        <h1
          className="text-4xl font-bold text-stone-900 mb-3"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {category.name}
        </h1>
        {category.description && (
          <p className="text-stone-600 max-w-xl mb-2">{category.description}</p>
        )}
        <p className="text-sm text-stone-400">{totalDocs} recipes</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-10">
        {/* Sidebar */}
        <aside className="lg:w-56 shrink-0">
          <div className="sticky top-24">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-stone-400 mb-3">
              All Categories
            </h3>
            <ul className="space-y-1">
              <li>
                <Link
                  href="/recipes"
                  className="block text-sm px-3 py-1.5 rounded-lg text-stone-500 hover:bg-[var(--color-sage-50)] hover:text-[var(--color-sage-700)]"
                >
                  All Recipes
                </Link>
              </li>
              {allCategories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/recipes/category/${cat.slug}`}
                    className={`block text-sm px-3 py-1.5 rounded-lg transition-colors ${
                      cat.slug === slug
                        ? 'bg-[var(--color-sage-100)] text-[var(--color-sage-800)] font-medium'
                        : 'text-stone-500 hover:bg-[var(--color-sage-50)] hover:text-[var(--color-sage-700)]'
                    }`}
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Grid */}
        <div className="flex-1 min-w-0">
          {recipes.length === 0 ? (
            <div className="py-20 text-center">
              <p className="text-stone-500 mb-4">No recipes in this category yet.</p>
              <Link
                href="/recipes"
                className="px-5 py-2.5 bg-[var(--color-sage-600)] text-white rounded-lg text-sm font-medium hover:bg-[var(--color-sage-700)]"
              >
                Browse All Recipes
              </Link>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {recipes.map((recipe, i) => (
                  <RecipeCard key={recipe.id} recipe={recipe as never} priority={i < 3} />
                ))}
              </div>
              <div className="mt-12">
                <Pagination
                  currentPage={page}
                  totalPages={totalPages}
                  basePath={`/recipes/category/${slug}`}
                />
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
