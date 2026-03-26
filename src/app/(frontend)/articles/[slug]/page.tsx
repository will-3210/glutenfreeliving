import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { getArticleBySlug, getArticles, getComments } from '@/lib/queries'
import { formatDate, getReadingTime } from '@/lib/utils'
import RichText from '@/components/ui/RichText'
import ArticleCard from '@/components/ui/ArticleCard'
import CommentForm from '@/components/ui/CommentForm'
import CommentList from '@/components/ui/CommentList'
import NewsletterSignup from '@/components/ui/NewsletterSignup'
import { BookOpen, Calendar, User } from 'lucide-react'
import type { Metadata } from 'next'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const article = await getArticleBySlug(slug)
  if (!article) return { title: 'Article Not Found' }

  const imageUrl =
    typeof article.featuredImage === 'object'
      ? (article.featuredImage as Record<string, unknown>)?.url as string
      : undefined

  return {
    title: article.seo?.metaTitle || article.title,
    description: article.seo?.metaDescription || article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt || '',
      images: imageUrl ? [{ url: imageUrl }] : [],
      type: 'article',
      publishedTime: article.publishedAt || undefined,
    },
  }
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params
  const article = await getArticleBySlug(slug)
  if (!article) notFound()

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
  const authorSlug =
    typeof article.author === 'object'
      ? (article.author as Record<string, unknown>)?.slug as string
      : null
  const authorTitle =
    typeof article.author === 'object'
      ? (article.author as Record<string, unknown>)?.title as string
      : null
  const authorAvatarUrl =
    typeof article.author === 'object'
      ? ((article.author as Record<string, unknown>)?.avatar as Record<string, unknown>)?.url as string
      : null

  const imageUrl =
    typeof article.featuredImage === 'object'
      ? (article.featuredImage as Record<string, unknown>)?.url as string
      : null
  const imageAlt =
    typeof article.featuredImage === 'object'
      ? (article.featuredImage as Record<string, unknown>)?.alt as string
      : article.title

  const readTime = article.content ? getReadingTime(article.content) : null

  const [relatedData, commentsData] = await Promise.all([
    getArticles({ limit: 3, category: categorySlug || undefined }),
    getComments({ articleId: article.id }),
  ])

  const relatedArticles = relatedData.docs.filter((a) => a.id !== article.id).slice(0, 3)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    image: imageUrl,
    author: { '@type': 'Person', name: authorName },
    datePublished: article.publishedAt,
    publisher: {
      '@type': 'Organization',
      name: 'GlutenFreeLiving',
      logo: { '@type': 'ImageObject', url: `${process.env.NEXT_PUBLIC_SITE_URL}/logo.png` },
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-stone-400 mb-8" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-stone-600">Home</Link>
          <span>/</span>
          <Link href="/articles" className="hover:text-stone-600">Articles</Link>
          {categoryName && categorySlug && (
            <>
              <span>/</span>
              <Link href={`/articles?category=${categorySlug}`} className="hover:text-stone-600">
                {categoryName}
              </Link>
            </>
          )}
          <span>/</span>
          <span className="text-stone-600 truncate max-w-xs">{article.title}</span>
        </nav>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Main column */}
          <div className="lg:col-span-2">
            {/* Article header */}
            <header className="mb-8">
              {categoryName && (
                <span className="text-xs font-semibold uppercase tracking-widest text-[var(--color-sage-600)] mb-3 block">
                  {categoryName}
                </span>
              )}
              <h1
                className="text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-900 leading-tight mb-5"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {article.title}
              </h1>
              {article.excerpt && (
                <p className="text-xl text-stone-500 leading-relaxed mb-6 font-light">
                  {article.excerpt}
                </p>
              )}

              {/* Byline */}
              <div className="flex items-center gap-4 py-4 border-t border-b border-stone-100">
                {authorAvatarUrl && (
                  <div className="relative w-10 h-10 rounded-full overflow-hidden shrink-0">
                    <Image src={authorAvatarUrl} alt={authorName || 'Author'} fill className="object-cover" />
                  </div>
                )}
                {!authorAvatarUrl && authorName && (
                  <div className="w-10 h-10 rounded-full bg-[var(--color-sage-200)] flex items-center justify-center text-[var(--color-sage-700)] font-semibold shrink-0">
                    {authorName.charAt(0)}
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1 text-sm">
                    <span className="text-stone-500">By</span>
                    {authorSlug ? (
                      <Link
                        href={`/authors/${authorSlug}`}
                        className="font-semibold text-stone-900 hover:text-[var(--color-sage-700)]"
                      >
                        {authorName}
                      </Link>
                    ) : (
                      <span className="font-semibold text-stone-900">{authorName}</span>
                    )}
                    {authorTitle && (
                      <span className="text-stone-400">· {authorTitle}</span>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-4 text-xs text-stone-400 shrink-0">
                  {article.publishedAt && (
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {formatDate(article.publishedAt)}
                    </span>
                  )}
                  {readTime && (
                    <span className="flex items-center gap-1">
                      <BookOpen className="w-3 h-3" />
                      {readTime}
                    </span>
                  )}
                </div>
              </div>
            </header>

            {/* Hero image */}
            {imageUrl && (
              <div className="relative aspect-video rounded-2xl overflow-hidden mb-10">
                <Image
                  src={imageUrl}
                  alt={imageAlt || article.title}
                  fill
                  priority
                  className="object-cover"
                />
              </div>
            )}

            {/* Article body */}
            {article.content && (
              <div className="prose-serif mb-12">
                <RichText content={article.content as never} />
              </div>
            )}

            {/* Author box */}
            {authorName && (
              <div className="bg-[var(--color-sage-50)] rounded-2xl p-6 mb-12 flex gap-5">
                {authorAvatarUrl ? (
                  <div className="relative w-16 h-16 rounded-full overflow-hidden shrink-0">
                    <Image src={authorAvatarUrl} alt={authorName} fill className="object-cover" />
                  </div>
                ) : (
                  <div className="w-16 h-16 rounded-full bg-[var(--color-sage-200)] flex items-center justify-center text-[var(--color-sage-700)] font-bold text-xl shrink-0">
                    {authorName.charAt(0)}
                  </div>
                )}
                <div>
                  <p className="text-xs uppercase tracking-widest text-stone-400 mb-1">Written by</p>
                  <p className="font-semibold text-stone-900 mb-0.5">{authorName}</p>
                  {authorTitle && <p className="text-sm text-stone-500">{authorTitle}</p>}
                  {authorSlug && (
                    <Link
                      href={`/authors/${authorSlug}`}
                      className="text-xs text-[var(--color-sage-600)] hover:underline mt-2 inline-block"
                    >
                      View all articles →
                    </Link>
                  )}
                </div>
              </div>
            )}

            {/* Newsletter mid-article */}
            <div className="mb-12">
              <NewsletterSignup variant="inline" source="article_page" />
            </div>

            {/* Comments */}
            <section id="comments">
              <h2
                className="text-2xl font-bold text-stone-900 mb-8"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Comments ({commentsData.totalDocs})
              </h2>
              <div className="mb-10">
                <CommentList comments={commentsData.docs as never} />
              </div>
              <CommentForm articleId={article.id} />
            </section>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <div className="sticky top-24 space-y-8">
              {/* Newsletter */}
              <div className="border border-stone-200 rounded-2xl p-6">
                <NewsletterSignup
                  variant="default"
                  source="article_page"
                  headline="Get More Like This"
                  subtext="Weekly gluten-free guides, recipes, and tips to your inbox."
                />
              </div>

              {/* Related articles */}
              {relatedArticles.length > 0 && (
                <div>
                  <h3
                    className="text-sm font-semibold uppercase tracking-widest text-stone-400 mb-4"
                  >
                    Related Articles
                  </h3>
                  <div className="space-y-5">
                    {relatedArticles.map((a) => (
                      <ArticleCard key={a.id} article={a as never} variant="horizontal" />
                    ))}
                  </div>
                </div>
              )}

              {/* Quick links */}
              <div className="border border-stone-200 rounded-2xl p-6">
                <h3 className="text-sm font-semibold text-stone-700 mb-4">Explore More</h3>
                <ul className="space-y-2">
                  {[
                    { label: 'All Recipes', href: '/recipes' },
                    { label: 'Beginner\'s Guide', href: '/articles/beginners-guide-to-gluten-free' },
                    { label: 'Nutrition Articles', href: '/articles?category=nutrition' },
                    { label: 'Product Reviews', href: '/articles?category=shopping' },
                  ].map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-stone-600 hover:text-[var(--color-sage-700)] flex items-center gap-1"
                      >
                        → {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>

        {/* Related articles section */}
        {relatedArticles.length > 0 && (
          <section className="mt-16 border-t border-stone-100 pt-16">
            <h2
              className="text-2xl font-bold text-stone-900 mb-8"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Keep Reading
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedArticles.map((a) => (
                <ArticleCard key={a.id} article={a as never} />
              ))}
            </div>
          </section>
        )}
      </article>
    </>
  )
}
