import Image from 'next/image'
import Link from 'next/link'
import { Clock, ChefHat, Users } from 'lucide-react'
import { cn, formatTime, formatDate } from '@/lib/utils'
import type { Recipe } from '@/payload-types'

type Props = {
  recipe: Recipe
  variant?: 'default' | 'featured' | 'compact'
  className?: string
  priority?: boolean
}

const DIFFICULTY_COLORS = {
  easy: 'bg-green-100 text-green-800',
  medium: 'bg-yellow-100 text-yellow-800',
  hard: 'bg-red-100 text-red-800',
}

export default function RecipeCard({ recipe, variant = 'default', className, priority }: Props) {
  const imageUrl =
    typeof recipe.featuredImage === 'object'
      ? (recipe.featuredImage as Record<string, unknown>)?.url as string
      : null

  const categoryName =
    typeof recipe.category === 'object'
      ? (recipe.category as Record<string, unknown>)?.name as string
      : null

  const categorySlug =
    typeof recipe.category === 'object'
      ? (recipe.category as Record<string, unknown>)?.slug as string
      : null

  const totalTime = recipe.totalTime || (recipe.prepTime || 0) + (recipe.cookTime || 0)

  if (variant === 'compact') {
    return (
      <Link
        href={`/recipes/${recipe.slug}`}
        className={cn(
          'flex gap-3 items-start group hover:bg-stone-50 p-2 -mx-2 rounded-lg transition-colors',
          className
        )}
      >
        {imageUrl && (
          <div className="relative w-16 h-16 rounded-lg overflow-hidden shrink-0">
            <Image
              src={imageUrl}
              alt={
                (typeof recipe.featuredImage === 'object'
                  ? (recipe.featuredImage as Record<string, unknown>)?.alt as string
                  : '') || recipe.title
              }
              fill
              className="object-cover"
            />
          </div>
        )}
        <div className="min-w-0">
          <p className="text-sm font-medium text-stone-900 group-hover:text-[var(--color-sage-700)] line-clamp-2 leading-snug">
            {recipe.title}
          </p>
          {totalTime > 0 && (
            <p className="text-xs text-stone-500 mt-1">{formatTime(totalTime)}</p>
          )}
        </div>
      </Link>
    )
  }

  if (variant === 'featured') {
    return (
      <Link
        href={`/recipes/${recipe.slug}`}
        className={cn('group block relative overflow-hidden rounded-2xl', className)}
      >
        <div className="relative aspect-[4/3]">
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={
                (typeof recipe.featuredImage === 'object'
                  ? (recipe.featuredImage as Record<string, unknown>)?.alt as string
                  : '') || recipe.title
              }
              fill
              priority={priority}
              className="object-cover recipe-card-image"
            />
          ) : (
            <div className="w-full h-full bg-[var(--color-sage-100)]" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
            {categoryName && (
              <span className="text-xs font-medium uppercase tracking-widest text-[var(--color-sage-300)] mb-2 block">
                {categoryName}
              </span>
            )}
            <h2
              className="text-2xl font-bold leading-tight mb-3 group-hover:text-[var(--color-sage-200)] transition-colors"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {recipe.title}
            </h2>
            <div className="flex items-center gap-4 text-sm text-white/80">
              {totalTime > 0 && (
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {formatTime(totalTime)}
                </span>
              )}
              {recipe.servings && (
                <span className="flex items-center gap-1">
                  <Users className="w-3.5 h-3.5" />
                  {recipe.servings} servings
                </span>
              )}
              {recipe.difficulty && (
                <span className="capitalize">{recipe.difficulty}</span>
              )}
            </div>
          </div>
        </div>
      </Link>
    )
  }

  // Default card
  return (
    <article className={cn('group', className)}>
      <Link href={`/recipes/${recipe.slug}`} className="block recipe-card-link">
        <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-[var(--color-sage-100)] mb-3">
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={
                (typeof recipe.featuredImage === 'object'
                  ? (recipe.featuredImage as Record<string, unknown>)?.alt as string
                  : '') || recipe.title
              }
              fill
              priority={priority}
              className="object-cover recipe-card-image"
            />
          ) : (
            <div className="w-full h-full bg-[var(--color-sage-100)] flex items-center justify-center">
              <ChefHat className="w-8 h-8 text-[var(--color-sage-300)]" />
            </div>
          )}
          {recipe.difficulty && (
            <span
              className={cn(
                'absolute top-3 left-3 text-xs font-medium px-2.5 py-1 rounded-full capitalize',
                DIFFICULTY_COLORS[recipe.difficulty as keyof typeof DIFFICULTY_COLORS] ||
                  'bg-stone-100 text-stone-700'
              )}
            >
              {recipe.difficulty}
            </span>
          )}
        </div>

        <div>
          {categoryName && categorySlug && (
            // plain span instead of nested Link — avoids hydration error and onClick handler
            <span className="text-xs font-medium uppercase tracking-widest text-[var(--color-sage-600)] mb-1.5 block">
              {categoryName}
            </span>
          )}
          <h3
            className="font-semibold text-stone-900 group-hover:text-[var(--color-sage-700)] transition-colors leading-snug mb-2 line-clamp-2"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {recipe.title}
          </h3>
          {recipe.description && (
            <p className="text-sm text-stone-500 line-clamp-2 mb-3">{recipe.description}</p>
          )}
          <div className="flex items-center gap-3 text-xs text-stone-400">
            {totalTime > 0 && (
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {formatTime(totalTime)}
              </span>
            )}
            {recipe.servings && (
              <span className="flex items-center gap-1">
                <Users className="w-3 h-3" />
                {recipe.servings}
              </span>
            )}
            {recipe.publishedAt && (
              <span className="ml-auto">{formatDate(recipe.publishedAt, 'MMM d')}</span>
            )}
          </div>
        </div>
      </Link>
    </article>
  )
}
