import Image from 'next/image'
import Link from 'next/link'
import { Clock, BookOpen } from 'lucide-react'
import { cn, formatDate, getReadingTime } from '@/lib/utils'
import type { Article } from '@/payload-types'

type Props = {
  article: Article
  variant?: 'default' | 'featured' | 'horizontal'
  className?: string
  priority?: boolean
}

export default function ArticleCard({ article, variant = 'default', className, priority }: Props) {
  const imageUrl =
    typeof article.featuredImage === 'object'
      ? (article.featuredImage as Record<string, unknown>)?.url as string
      : null

  const imageAlt =
    typeof article.featuredImage === 'object'
      ? (article.featuredImage as Record<string, unknown>)?.alt as string
      : article.title

  const categoryName =
    typeof article.category === 'object'
      ? (article.category as Record<string, unknown>)?.name as string
      : null

  const categorySlug =
    typeof article.category === 'object'
      ? (article.category as Record<string, unknown>)?.slug as string
      : null

  const authorName =
    typeof article.author === 'object'
      ? (article.author as Record<string, unknown>)?.name as string
      : null

  const readTime = article.content ? getReadingTime(article.content) : null

  if (variant === 'featured') {
    return (
      <article className={cn('group', className)}>
        <Link href={`/articles/${article.slug}`} className="block">
          <div className="relative aspect-[16/9] rounded-2xl overflow-hidden bg-stone-100 mb-5">
            {imageUrl ? (
              <Image
                src={imageUrl}
                alt={imageAlt || article.title}
                fill
                priority={priority}
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            ) : (
              <div className="w-full h-full bg-[var(--color-sage-100)]" />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
          </div>
          <div>
            {categoryName && categorySlug && (
              <span className="text-xs font-semibold uppercase tracking-widest text-[var(--color-sage-600)] mb-2 block">
                {categoryName}
              </span>
            )}
            <h2
              className="text-2xl lg:text-3xl font-bold text-stone-900 group-hover:text-[var(--color-sage-700)] transition-colors leading-tight mb-3"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {article.title}
            </h2>
            {article.excerpt && (
              <p className="text-stone-600 leading-relaxed mb-4 line-clamp-3">{article.excerpt}</p>
            )}
            <div className="flex items-center gap-4 text-xs text-stone-400">
              {authorName && <span>{authorName}</span>}
              {article.publishedAt && (
                <span>{formatDate(article.publishedAt, 'MMM d, yyyy')}</span>
              )}
              {readTime && (
                <span className="flex items-center gap-1">
                  <BookOpen className="w-3 h-3" />
                  {readTime}
                </span>
              )}
            </div>
          </div>
        </Link>
      </article>
    )
  }

  if (variant === 'horizontal') {
    return (
      <article className={cn('group flex gap-4', className)}>
        <Link href={`/articles/${article.slug}`} className="flex gap-4 w-full">
          {imageUrl && (
            <div className="relative w-28 h-28 sm:w-36 sm:h-28 rounded-xl overflow-hidden shrink-0 bg-stone-100">
              <Image
                src={imageUrl}
                alt={imageAlt || article.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
            </div>
          )}
          <div className="min-w-0 py-1">
            {categoryName && (
              <span className="text-xs font-semibold uppercase tracking-widest text-[var(--color-sage-600)] mb-1.5 block">
                {categoryName}
              </span>
            )}
            <h3
              className="font-semibold text-stone-900 group-hover:text-[var(--color-sage-700)] transition-colors leading-snug mb-2 line-clamp-2"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {article.title}
            </h3>
            <div className="flex items-center gap-3 text-xs text-stone-400">
              {article.publishedAt && (
                <span>{formatDate(article.publishedAt, 'MMM d, yyyy')}</span>
              )}
              {readTime && (
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {readTime}
                </span>
              )}
            </div>
          </div>
        </Link>
      </article>
    )
  }

  // Default
  return (
    <article className={cn('group', className)}>
      <Link href={`/articles/${article.slug}`} className="block">
        <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-stone-100 mb-3">
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={imageAlt || article.title}
              fill
              priority={priority}
              className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
            />
          ) : (
            <div className="w-full h-full bg-[var(--color-sage-100)] flex items-center justify-center">
              <BookOpen className="w-8 h-8 text-[var(--color-sage-300)]" />
            </div>
          )}
          {article.articleType && article.articleType !== 'guide' && (
            <span className="absolute top-3 left-3 text-xs font-medium px-2.5 py-1 rounded-full bg-white/90 text-stone-700 capitalize">
              {article.articleType}
            </span>
          )}
        </div>
        <div>
          {categoryName && categorySlug && (
            <span className="text-xs font-semibold uppercase tracking-widest text-[var(--color-sage-600)] mb-1.5 block">
              {categoryName}
            </span>
          )}
          <h3
            className="font-semibold text-stone-900 group-hover:text-[var(--color-sage-700)] transition-colors leading-snug mb-2 line-clamp-2"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {article.title}
          </h3>
          {article.excerpt && (
            <p className="text-sm text-stone-500 line-clamp-2 mb-3">{article.excerpt}</p>
          )}
          <div className="flex items-center gap-3 text-xs text-stone-400">
            {authorName && <span>{authorName}</span>}
            {article.publishedAt && (
              <span>{formatDate(article.publishedAt, 'MMM d')}</span>
            )}
            {readTime && (
              <span className="flex items-center gap-1 ml-auto">
                <BookOpen className="w-3 h-3" />
                {readTime}
              </span>
            )}
          </div>
        </div>
      </Link>
    </article>
  )
}
