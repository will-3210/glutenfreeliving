import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { getRecipeBySlug, getRelatedRecipes, getComments } from '@/lib/queries'
import { formatDate, formatTime } from '@/lib/utils'
import DietaryBadges from '@/components/ui/DietaryBadges'
import RecipeCard from '@/components/ui/RecipeCard'
import RecipeActions from '@/components/ui/RecipeActions'
import CommentForm from '@/components/ui/CommentForm'
import CommentList from '@/components/ui/CommentList'
import NewsletterSignup from '@/components/ui/NewsletterSignup'
import IngredientList from '@/components/recipe/IngredientList'
import InstructionSteps from '@/components/recipe/InstructionSteps'
import NutritionCard from '@/components/recipe/NutritionCard'
import RichText from '@/components/ui/RichText'
import { Clock, ChefHat, Users, Clock3 } from 'lucide-react'
import type { Metadata } from 'next'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const recipe = await getRecipeBySlug(slug)
  if (!recipe) return { title: 'Recipe Not Found' }

  const imageUrl =
    typeof recipe.featuredImage === 'object'
      ? (recipe.featuredImage as Record<string, unknown>)?.url as string
      : undefined

  return {
    title: recipe.seo?.metaTitle || recipe.title,
    description: recipe.seo?.metaDescription || recipe.description,
    openGraph: {
      title: recipe.title,
      description: recipe.description || '',
      images: imageUrl ? [{ url: imageUrl }] : [],
      type: 'article',
      publishedTime: recipe.publishedAt || undefined,
    },
  }
}

export default async function RecipePage({ params }: Props) {
  const { slug } = await params
  const recipe = await getRecipeBySlug(slug)
  if (!recipe) notFound()

  const categoryId =
    typeof recipe.category === 'object'
      ? (recipe.category as Record<string, unknown>)?.id as string
      : recipe.category as string

  const categoryName =
    typeof recipe.category === 'object'
      ? (recipe.category as Record<string, unknown>)?.name as string
      : null

  const categorySlug =
    typeof recipe.category === 'object'
      ? (recipe.category as Record<string, unknown>)?.slug as string
      : null

  const authorName =
    typeof recipe.author === 'object'
      ? (recipe.author as Record<string, unknown>)?.name as string
      : null

  const authorSlug =
    typeof recipe.author === 'object'
      ? (recipe.author as Record<string, unknown>)?.slug as string
      : null

  const imageUrl =
    typeof recipe.featuredImage === 'object'
      ? (recipe.featuredImage as Record<string, unknown>)?.url as string
      : null

  const imageAlt =
    typeof recipe.featuredImage === 'object'
      ? (recipe.featuredImage as Record<string, unknown>)?.alt as string
      : recipe.title

  const [relatedRecipes, commentsData] = await Promise.all([
    getRelatedRecipes(recipe.id, categoryId, 3),
    getComments({ recipeId: recipe.id }),
  ])

  const totalTime = recipe.totalTime || (recipe.prepTime || 0) + (recipe.cookTime || 0)

  // Determine if this is a proper recipe (has ingredients/instructions) or an article-style post
  const hasIngredients = Array.isArray(recipe.ingredients) && recipe.ingredients.length > 0
  const hasInstructions = Array.isArray(recipe.instructions) && recipe.instructions.length > 0
  const hasRecipeMeta = recipe.prepTime || recipe.cookTime || hasIngredients || hasInstructions
  const isProperRecipe = hasIngredients || hasInstructions

  // Get content paragraphs, filtering out ones that duplicate the description
  const contentChildren = (recipe.content as any)?.root?.children || []
  const descriptionText = recipe.description?.trim().toLowerCase().slice(0, 80) || ''
  const filteredContent = {
    root: {
      ...(recipe.content as any)?.root,
      children: contentChildren.filter((node: any) => {
        // Filter out paragraphs that are identical or very similar to the description
        const nodeText = node.children?.[0]?.text?.trim().toLowerCase().slice(0, 80) || ''
        return nodeText && nodeText !== descriptionText
      })
    }
  }
  const hasContent = filteredContent.root.children.length > 0

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': isProperRecipe ? 'Recipe' : 'Article',
    name: recipe.title,
    description: recipe.description,
    image: imageUrl,
    author: { '@type': 'Person', name: authorName },
    datePublished: recipe.publishedAt,
    ...(isProperRecipe ? {
      prepTime: recipe.prepTime ? `PT${recipe.prepTime}M` : undefined,
      cookTime: recipe.cookTime ? `PT${recipe.cookTime}M` : undefined,
      totalTime: totalTime ? `PT${totalTime}M` : undefined,
      recipeYield: recipe.servings ? `${recipe.servings} servings` : undefined,
      recipeCategory: categoryName,
    } : {}),
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <article className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-stone-400 mb-8" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-stone-600">Home</Link>
          <span>/</span>
          <Link href="/recipes" className="hover:text-stone-600">Recipes</Link>
          {categoryName && categorySlug && (
            <>
              <span>/</span>
              <Link href={`/recipes/category/${categorySlug}`} className="hover:text-stone-600">{categoryName}</Link>
            </>
          )}
          <span>/</span>
          <span className="text-stone-600 truncate max-w-xs">{recipe.title}</span>
        </nav>

        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <header className="mb-8">
              {categoryName && categorySlug && (
                <Link
                  href={`/recipes/category/${categorySlug}`}
                  className="text-xs font-semibold uppercase tracking-widest text-[var(--color-sage-600)] hover:text-[var(--color-sage-800)] mb-3 block"
                >
                  {categoryName}
                </Link>
              )}
              <h1
                className="text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-900 leading-tight mb-4"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {recipe.title}
              </h1>
              {recipe.description && (
                <p className="text-lg text-stone-600 leading-relaxed mb-5">{recipe.description}</p>
              )}
              <div className="flex flex-wrap items-center gap-4 text-sm text-stone-500 mb-5">
                {authorName && (
                  <span>
                    By{' '}
                    {authorSlug ? (
                      <Link href={`/authors/${authorSlug}`} className="font-semibold text-stone-700 hover:text-[var(--color-sage-700)]">
                        {authorName}
                      </Link>
                    ) : (
                      <strong className="text-stone-700">{authorName}</strong>
                    )}
                  </span>
                )}
                {recipe.publishedAt && <span>{formatDate(recipe.publishedAt)}</span>}
                <RecipeActions title={recipe.title} />
              </div>
              {recipe.dietaryInfo && (
                <DietaryBadges dietaryInfo={recipe.dietaryInfo as Record<string, boolean>} />
              )}
            </header>

            {imageUrl && (
              <div className="relative aspect-[4/3] sm:aspect-video rounded-2xl overflow-hidden mb-10">
                <Image src={imageUrl} alt={imageAlt || recipe.title} fill priority className="object-cover" />
              </div>
            )}

            {/* Only show recipe meta bar if there's actual recipe data */}
            {hasRecipeMeta && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10 p-5 bg-[var(--color-sage-50)] rounded-2xl">
                {recipe.prepTime ? (
                  <div className="text-center">
                    <Clock className="w-5 h-5 text-[var(--color-sage-500)] mx-auto mb-1" />
                    <div className="text-xs text-stone-500 uppercase tracking-wide mb-0.5">Prep</div>
                    <div className="font-semibold text-stone-900 text-sm">{formatTime(recipe.prepTime)}</div>
                  </div>
                ) : null}
                {recipe.cookTime ? (
                  <div className="text-center">
                    <Clock3 className="w-5 h-5 text-[var(--color-sage-500)] mx-auto mb-1" />
                    <div className="text-xs text-stone-500 uppercase tracking-wide mb-0.5">Cook</div>
                    <div className="font-semibold text-stone-900 text-sm">{formatTime(recipe.cookTime)}</div>
                  </div>
                ) : null}
                {recipe.servings ? (
                  <div className="text-center">
                    <Users className="w-5 h-5 text-[var(--color-sage-500)] mx-auto mb-1" />
                    <div className="text-xs text-stone-500 uppercase tracking-wide mb-0.5">Serves</div>
                    <div className="font-semibold text-stone-900 text-sm">{recipe.servings}</div>
                  </div>
                ) : null}
                {recipe.difficulty ? (
                  <div className="text-center">
                    <ChefHat className="w-5 h-5 text-[var(--color-sage-500)] mx-auto mb-1" />
                    <div className="text-xs text-stone-500 uppercase tracking-wide mb-0.5">Difficulty</div>
                    <div className="font-semibold text-stone-900 text-sm capitalize">{recipe.difficulty}</div>
                  </div>
                ) : null}
              </div>
            )}

            {/* Main body content — deduplicated */}
            {hasContent && (
              <div className="mb-10 prose prose-stone prose-lg max-w-none leading-relaxed">
                <RichText content={filteredContent as never} />
              </div>
            )}

            {/* Instructions */}
            {hasInstructions && (
              <section className="mb-12">
                <h2 className="text-2xl font-bold text-stone-900 mb-6" style={{ fontFamily: 'var(--font-display)' }}>
                  Instructions
                </h2>
                <InstructionSteps steps={recipe.instructions as never} />
              </section>
            )}

            {recipe.notes && (
              <section className="mb-12 bg-amber-50 border border-amber-200 rounded-2xl p-6">
                <h2 className="text-xl font-bold text-amber-900 mb-4" style={{ fontFamily: 'var(--font-display)' }}>
                  💡 Recipe Notes
                </h2>
                <RichText content={recipe.notes as never} className="text-amber-800" />
              </section>
            )}

            <div className="my-12">
              <NewsletterSignup variant="inline" source="recipe_page" />
            </div>

            <section id="comments" className="mb-12">
              <h2 className="text-2xl font-bold text-stone-900 mb-8" style={{ fontFamily: 'var(--font-display)' }}>
                Comments ({commentsData.totalDocs})
              </h2>
              <div className="mb-10">
                <CommentList comments={commentsData.docs as never} />
              </div>
              <CommentForm recipeId={recipe.id} hasRating />
            </section>
          </div>

          {/* Sidebar — only show if there are ingredients or nutrition */}
          <aside className="lg:col-span-1">
            <div className="sticky top-24 space-y-8">
              {hasIngredients && (
                <div className="border border-stone-200 rounded-2xl p-6">
                  <h2 className="text-xl font-bold text-stone-900 mb-5" style={{ fontFamily: 'var(--font-display)' }}>
                    Ingredients
                  </h2>
                  <IngredientList ingredients={recipe.ingredients as never} servings={recipe.servings || 4} />
                </div>
              )}
              {recipe.nutrition && Object.values(recipe.nutrition as Record<string, unknown>).some(Boolean) && (
                <NutritionCard nutrition={recipe.nutrition as never} servings={recipe.servings} />
              )}
              {/* Related articles sidebar when no recipe data */}
              {!isProperRecipe && relatedRecipes.length > 0 && (
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-widest text-stone-400 mb-4">Related</h3>
                  <div className="space-y-4">
                    {relatedRecipes.slice(0, 4).map((r) => (
                      <Link
                        key={r.id}
                        href={`/recipes/${r.slug}`}
                        className="block group"
                      >
                        <p className="text-sm font-medium text-stone-900 group-hover:text-[var(--color-sage-700)] leading-snug">
                          {r.title}
                        </p>
                        {r.publishedAt && (
                          <p className="text-xs text-stone-400 mt-0.5">{formatDate(r.publishedAt, 'MMM d, yyyy')}</p>
                        )}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </aside>
        </div>

        {/* Related recipes grid — only for proper recipes */}
        {isProperRecipe && relatedRecipes.length > 0 && (
          <section className="mt-16 border-t border-stone-100 pt-16">
            <h2 className="text-2xl font-bold text-stone-900 mb-8" style={{ fontFamily: 'var(--font-display)' }}>
              You Might Also Like
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedRecipes.map((r) => (
                <RecipeCard key={r.id} recipe={r as never} />
              ))}
            </div>
          </section>
        )}
      </article>
    </>
  )
}
