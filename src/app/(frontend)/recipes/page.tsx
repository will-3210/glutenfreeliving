import { getRecipes } from '@/lib/queries'
import RecipeCard from '@/components/ui/RecipeCard'
import Pagination from '@/components/ui/Pagination'
import Link from 'next/link'
import { SlidersHorizontal } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Gluten-Free Recipes',
  description: 'Browse hundreds of tested gluten-free recipes — from easy weeknight dinners to impressive celebration cakes.',
}

type Props = {
  searchParams: Promise<{ page?: string; difficulty?: string }>
}

const CATEGORIES = [
  { name: 'Breakfast', slug: 'breakfast' },
  { name: 'Lunch', slug: 'lunch' },
  { name: 'Dinner', slug: 'dinner' },
  { name: 'Desserts & Sweets', slug: 'desserts' },
  { name: 'Snacks & Appetizers', slug: 'snacks' },
  { name: 'Breads & Baking', slug: 'breads-baking' },
  { name: 'Soups & Salads', slug: 'soups-salads' },
  { name: 'Pasta & Noodles', slug: 'pasta-noodles' },
  { name: 'Meat & Poultry', slug: 'meat-poultry' },
  { name: 'Seafood', slug: 'seafood' },
  { name: 'Vegetarian', slug: 'vegetarian' },
  { name: 'Vegan', slug: 'vegan' },
  { name: 'Dairy Free', slug: 'dairy-free' },
  { name: 'Drinks & Smoothies', slug: 'drinks-smoothies' },
]

const DIFFICULTY_OPTIONS = [
  { label: 'All Levels', value: '' },
  { label: 'Easy', value: 'easy' },
  { label: 'Medium', value: 'medium' },
  { label: 'Hard', value: 'hard' },
]

export default async function RecipesPage({ searchParams }: Props) {
  const { page: pageStr, difficulty } = await searchParams
  const page = parseInt(pageStr || '1')

  const data = await getRecipes({
    page,
    limit: 12,
    sort: '-publishedAt',
  })

  const { docs: recipes, totalPages, totalDocs } = data

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-10">
        <span className="text-xs font-semibold uppercase tracking-widest text-[var(--color-sage-600)] mb-2 block">The Kitchen</span>
        <h1 className="text-4xl font-bold text-stone-900 mb-3" style={{ fontFamily: 'var(--font-display)' }}>
          Gluten-Free Recipes
        </h1>
        <p className="text-stone-600 max-w-xl">
          {totalDocs.toLocaleString()} tested recipes, all 100% gluten free. Browse by category or difficulty.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-10">
        {/* Sidebar */}
        <aside className="lg:w-56 shrink-0">
          <div className="sticky top-24 space-y-6">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-widest text-stone-400 mb-3">Categories</h3>
              <ul className="space-y-1">
                <li>
                  <Link href="/recipes" className="block text-sm px-3 py-1.5 rounded-lg text-stone-600 hover:bg-[var(--color-sage-50)] hover:text-[var(--color-sage-700)] transition-colors">
                    All Recipes
                  </Link>
                </li>
                {CATEGORIES.map((cat) => (
                  <li key={cat.slug}>
                    <Link
                      href={`/recipes/category/${cat.slug}`}
                      className="block text-sm px-3 py-1.5 rounded-lg text-stone-600 hover:bg-[var(--color-sage-50)] hover:text-[var(--color-sage-700)] transition-colors"
                    >
                      {cat.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-widest text-stone-400 mb-3">Difficulty</h3>
              <ul className="space-y-1">
                {DIFFICULTY_OPTIONS.map((opt) => (
                  <li key={opt.value}>
                    <Link
                      href={opt.value ? `/recipes?difficulty=${opt.value}` : '/recipes'}
                      className="block text-sm px-3 py-1.5 rounded-lg text-stone-600 hover:bg-[var(--color-sage-50)] hover:text-[var(--color-sage-700)] transition-colors"
                    >
                      {opt.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </aside>

        {/* Recipe grid */}
        <div className="flex-1 min-w-0">
          {recipes.length === 0 ? (
            <div className="py-20 text-center">
              <SlidersHorizontal className="w-10 h-10 text-stone-300 mx-auto mb-4" />
              <h2 className="text-xl font-semibold text-stone-700 mb-2">No recipes found</h2>
              <Link href="/recipes" className="px-5 py-2.5 bg-[var(--color-sage-600)] text-white rounded-lg text-sm font-medium">
                Clear Filters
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
                <Pagination currentPage={page} totalPages={totalPages} basePath="/recipes" />
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
