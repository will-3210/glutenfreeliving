import Link from 'next/link'
import { getRecipes, getArticles } from '@/lib/queries'
import RecipeCard from '@/components/ui/RecipeCard'
import ArticleCard from '@/components/ui/ArticleCard'
import NewsletterSignup from '@/components/ui/NewsletterSignup'
import { ChevronRight, Leaf, Star, Shield, BookOpen } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'GlutenFreeLiving — Gluten-Free Recipes & Nutrition',
  description:
    'Discover hundreds of delicious gluten-free recipes, expert nutrition advice, and tips for living well without gluten.',
}

const STATS = [
  { value: '2,451', label: 'Tested Recipes' },
  { value: '633', label: 'Expert Articles' },
  { value: '100%', label: 'Gluten Free' },
  { value: '80+', label: 'Authors' },
]

const FEATURES = [
  { icon: Leaf, title: 'Always Gluten Free', text: 'Every recipe is 100% gluten free, tested in our kitchen.' },
  { icon: Star, title: 'Expert Nutrition', text: 'Guidance from registered dietitians who live gluten-free.' },
  { icon: Shield, title: 'Safe for Celiac', text: 'Clear labeling on allergens, cross-contamination risks, and substitutions.' },
  { icon: BookOpen, title: 'In-Depth Guides', text: 'From diagnosis to restaurant dining — we cover the whole journey.' },
]

const CATEGORY_PILLS = [
  { name: 'Breakfast', slug: 'breakfast' },
  { name: 'Dinner', slug: 'dinner' },
  { name: 'Desserts', slug: 'desserts' },
  { name: 'Breads & Baking', slug: 'breads-baking' },
  { name: 'Snacks', slug: 'snacks' },
  { name: 'Soups & Salads', slug: 'soups-salads' },
  { name: 'Vegetarian', slug: 'vegetarian' },
  { name: 'Vegan', slug: 'vegan' },
  { name: 'Pasta', slug: 'pasta-noodles' },
  { name: 'Seafood', slug: 'seafood' },
]

export default async function HomePage() {
  const [recipesData, articlesData] = await Promise.all([
    getRecipes({ limit: 7, sort: '-publishedAt' }),
    getArticles({ limit: 4, sort: '-publishedAt' }),
  ])

  const featuredRecipes = recipesData?.docs ?? []
  const featuredArticles = articlesData?.docs ?? []
  const [heroRecipe, ...gridRecipes] = featuredRecipes

  return (
    <>
      {/* ── Hero ── */}
      <section className="relative bg-[var(--color-warm-cream)] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[var(--color-sage-600)] mb-6">
                <Leaf className="w-3.5 h-3.5" /> 100% Gluten Free
              </span>
              <h1
                className="text-4xl sm:text-5xl lg:text-6xl font-bold text-stone-900 leading-tight mb-6"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Gluten&#8209;Free Living,{' '}
                <span className="text-[var(--color-sage-600)]">Made Delicious</span>
              </h1>
              <p className="text-lg text-stone-600 leading-relaxed mb-8 max-w-lg">
                Hundreds of tested recipes, expert nutrition guidance, and a community that
                truly gets what it means to live gluten-free.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/recipes" className="px-6 py-3 bg-[var(--color-sage-600)] text-white font-semibold rounded-xl hover:bg-[var(--color-sage-700)] transition-colors">
                  Browse Recipes
                </Link>
                <Link href="/articles" className="px-6 py-3 border border-stone-300 text-stone-700 font-semibold rounded-xl hover:bg-white transition-colors">
                  Read Our Guides
                </Link>
              </div>
            </div>

            {heroRecipe ? (
              <div className="relative">
                <RecipeCard recipe={heroRecipe as never} variant="featured" priority />
              </div>
            ) : (
              <div className="relative rounded-2xl overflow-hidden bg-[var(--color-sage-100)] aspect-[4/3] flex items-center justify-center">
                <p className="text-[var(--color-sage-600)] font-semibold">Recipes loading...</p>
              </div>
            )}
          </div>
        </div>
        <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full opacity-30 pointer-events-none" style={{ background: 'var(--color-sage-200)', filter: 'blur(80px)' }} />
      </section>

      {/* ── Stats ── */}
      <section className="bg-[var(--color-sage-700)] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {STATS.map(({ value, label }) => (
              <div key={label} className="text-center">
                <div className="text-3xl font-bold text-[var(--color-sage-200)] mb-1" style={{ fontFamily: 'var(--font-display)' }}>{value}</div>
                <div className="text-sm text-white/70">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Category pills ── */}
      <section className="bg-white border-b border-stone-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-3 overflow-x-auto pb-1">
            <Link href="/recipes" className="shrink-0 px-4 py-2 rounded-full border border-[var(--color-sage-300)] bg-[var(--color-sage-50)] text-[var(--color-sage-700)] text-sm font-medium hover:bg-[var(--color-sage-100)] transition-colors">
              All Recipes
            </Link>
            {CATEGORY_PILLS.map((cat) => (
              <Link
                key={cat.slug}
                href={`/recipes/category/${cat.slug}`}
                className="shrink-0 px-4 py-2 rounded-full border border-stone-200 text-stone-600 text-sm font-medium hover:border-[var(--color-sage-300)] hover:text-[var(--color-sage-700)] transition-colors"
              >
                {cat.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Latest Recipes ── */}
      {gridRecipes.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex items-center justify-between mb-8">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[var(--color-sage-600)] mb-2 block">Fresh from the kitchen</span>
              <h2 className="text-3xl font-bold text-stone-900" style={{ fontFamily: 'var(--font-display)' }}>Latest Recipes</h2>
            </div>
            <Link href="/recipes" className="flex items-center gap-1 text-sm font-medium text-[var(--color-sage-700)] hover:text-[var(--color-sage-900)]">
              View all <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {gridRecipes.slice(0, 6).map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe as never} />
            ))}
          </div>
        </section>
      )}

      {/* ── Why GFL ── */}
      <section className="bg-[var(--color-earth-100)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-stone-900 mb-3" style={{ fontFamily: 'var(--font-display)' }}>Why GlutenFreeLiving?</h2>
            <p className="text-stone-600 max-w-xl mx-auto">We&apos;re not just a recipe site — we&apos;re a complete resource built by and for people living gluten-free.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {FEATURES.map(({ icon: Icon, title, text }) => (
              <div key={title} className="text-center">
                <div className="w-12 h-12 rounded-2xl bg-[var(--color-sage-100)] flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-5 h-5 text-[var(--color-sage-600)]" />
                </div>
                <h3 className="font-semibold text-stone-900 mb-2">{title}</h3>
                <p className="text-sm text-stone-600 leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Latest Articles ── */}
      {featuredArticles.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex items-center justify-between mb-8">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[var(--color-sage-600)] mb-2 block">Learn More</span>
              <h2 className="text-3xl font-bold text-stone-900" style={{ fontFamily: 'var(--font-display)' }}>Expert Articles & Guides</h2>
            </div>
            <Link href="/articles" className="flex items-center gap-1 text-sm font-medium text-[var(--color-sage-700)] hover:text-[var(--color-sage-900)]">
              View all <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredArticles.map((article) => (
              <ArticleCard key={article.id} article={article as never} />
            ))}
          </div>
        </section>
      )}

      {/* ── Newsletter ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <NewsletterSignup variant="banner" source="homepage" />
      </section>
    </>
  )
}
