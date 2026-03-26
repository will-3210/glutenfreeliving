import { getPayloadClient } from './payload'

// ─── Recipes ───────────────────────────────────────────────────────────────

export async function getRecipes(opts?: {
  limit?: number
  page?: number
  category?: string
  tag?: string
  featured?: boolean
  sort?: string
}) {
  try {
    const payload = await getPayloadClient()
    const where: Record<string, unknown> = { _status: { equals: 'published' } }
    if (opts?.category) where['category.slug'] = { equals: opts.category }
    if (opts?.tag) where['tags.slug'] = { equals: opts.tag }
    if (opts?.featured) where.featured = { equals: true }

    return payload.find({
      collection: 'recipes',
      where,
      limit: opts?.limit ?? 12,
      page: opts?.page ?? 1,
      sort: opts?.sort ?? '-publishedAt',
      depth: 2,
    })
  } catch {
    return { docs: [], totalDocs: 0, totalPages: 0, page: 1, hasNextPage: false, hasPrevPage: false }
  }
}

export async function getRecipeBySlug(slug: string) {
  try {
    const payload = await getPayloadClient()
    const result = await payload.find({
      collection: 'recipes',
      where: { slug: { equals: slug } },
      depth: 3,
      limit: 1,
    })
    return result.docs[0]
  } catch {
    return undefined
  }
}

export async function getRelatedRecipes(recipeId: string, categoryId: string, limit = 4) {
  try {
    const payload = await getPayloadClient()
    const result = await payload.find({
      collection: 'recipes',
      where: {
        _status: { equals: 'published' },
        id: { not_equals: recipeId },
        category: { equals: categoryId },
      },
      limit,
      sort: '-publishedAt',
      depth: 2,
    })
    return result.docs
  } catch {
    return []
  }
}

// ─── Articles ─────────────────────────────────────────────────────────────

export async function getArticles(opts?: {
  limit?: number
  page?: number
  category?: string
  featured?: boolean
  sort?: string
}) {
  try {
    const payload = await getPayloadClient()
    const where: Record<string, unknown> = { _status: { equals: 'published' } }
    if (opts?.category) where['category.slug'] = { equals: opts.category }
    if (opts?.featured) where.featured = { equals: true }

    return payload.find({
      collection: 'articles',
      where,
      limit: opts?.limit ?? 12,
      page: opts?.page ?? 1,
      sort: opts?.sort ?? '-publishedAt',
      depth: 2,
    })
  } catch {
    return { docs: [], totalDocs: 0, totalPages: 0, page: 1, hasNextPage: false, hasPrevPage: false }
  }
}

export async function getArticleBySlug(slug: string) {
  try {
    const payload = await getPayloadClient()
    const result = await payload.find({
      collection: 'articles',
      where: { slug: { equals: slug } },
      depth: 3,
      limit: 1,
    })
    return result.docs[0]
  } catch {
    return undefined
  }
}

// ─── Categories ───────────────────────────────────────────────────────────
// Note: categories collection has no 'type' field — just fetch all of them

export async function getCategories(_type?: 'recipes' | 'articles' | 'both') {
  try {
    const payload = await getPayloadClient()
    const result = await payload.find({
      collection: 'categories',
      sort: 'name',
      limit: 100,
      depth: 0,
    })
    return result.docs
  } catch {
    return []
  }
}

export async function getCategoryBySlug(slug: string) {
  try {
    const payload = await getPayloadClient()
    const result = await payload.find({
      collection: 'categories',
      where: { slug: { equals: slug } },
      depth: 1,
      limit: 1,
    })
    return result.docs[0]
  } catch {
    return undefined
  }
}

// ─── Authors ──────────────────────────────────────────────────────────────

export async function getAuthorBySlug(slug: string) {
  try {
    const payload = await getPayloadClient()
    const result = await payload.find({
      collection: 'authors',
      where: { slug: { equals: slug } },
      depth: 2,
      limit: 1,
    })
    return result.docs[0]
  } catch {
    return undefined
  }
}

// ─── Globals ──────────────────────────────────────────────────────────────

export async function getSiteSettings() {
  try {
    const payload = await getPayloadClient()
    return payload.findGlobal({ slug: 'site-settings', depth: 2 })
  } catch {
    return null
  }
}

export async function getNavigation() {
  try {
    const payload = await getPayloadClient()
    return payload.findGlobal({ slug: 'navigation', depth: 1 })
  } catch {
    return null
  }
}

export async function getHomepage() {
  try {
    const payload = await getPayloadClient()
    return payload.findGlobal({ slug: 'homepage', depth: 3 })
  } catch {
    return null
  }
}

// ─── Comments ─────────────────────────────────────────────────────────────

export async function getComments(opts: { recipeId?: string; articleId?: string }) {
  try {
    const payload = await getPayloadClient()
    const where: Record<string, unknown> = { approved: { equals: true } }
    if (opts.recipeId) where.recipe = { equals: opts.recipeId }
    if (opts.articleId) where.article = { equals: opts.articleId }

    return payload.find({
      collection: 'comments',
      where,
      sort: '-createdAt',
      depth: 0,
    })
  } catch {
    return { docs: [], totalDocs: 0, totalPages: 0 }
  }
}

// ─── Search ───────────────────────────────────────────────────────────────

export async function searchContent(query: string) {
  try {
    const payload = await getPayloadClient()
    const [recipes, articles] = await Promise.all([
      payload.find({
        collection: 'recipes',
        where: {
          _status: { equals: 'published' },
          or: [{ title: { like: query } }, { description: { like: query } }],
        },
        limit: 5,
        depth: 1,
      }),
      payload.find({
        collection: 'articles',
        where: {
          _status: { equals: 'published' },
          or: [{ title: { like: query } }, { excerpt: { like: query } }],
        },
        limit: 5,
        depth: 1,
      }),
    ])
    return { recipes: recipes.docs, articles: articles.docs }
  } catch {
    return { recipes: [], articles: [] }
  }
}
