import { MetadataRoute } from 'next'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://glutenfreeliving.com'

  const staticPages: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: new Date(), changeFrequency: 'daily', priority: 1.0 },
    { url: `${baseUrl}/recipes`, lastModified: new Date(), changeFrequency: 'daily', priority: 0.9 },
    { url: `${baseUrl}/articles`, lastModified: new Date(), changeFrequency: 'daily', priority: 0.9 },
    { url: `${baseUrl}/about`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.5 },
    { url: `${baseUrl}/authors`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.6 },
    { url: `${baseUrl}/contact`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.4 },
  ]

  try {
    const { getPayloadClient } = await import('@/lib/payload')
    const payload = await getPayloadClient()

    const [recipes, articles, categories, authors] = await Promise.all([
      payload.find({ collection: 'recipes', where: { _status: { equals: 'published' } }, limit: 1000, depth: 0 }),
      payload.find({ collection: 'articles', where: { _status: { equals: 'published' } }, limit: 1000, depth: 0 }),
      payload.find({ collection: 'categories', limit: 100, depth: 0 }),
      payload.find({ collection: 'authors', limit: 100, depth: 0 }),
    ])

    const recipePages: MetadataRoute.Sitemap = recipes.docs.map((r) => ({
      url: `${baseUrl}/recipes/${r.slug}`,
      lastModified: new Date(r.updatedAt),
      changeFrequency: 'weekly',
      priority: 0.8,
    }))

    const articlePages: MetadataRoute.Sitemap = articles.docs.map((a) => ({
      url: `${baseUrl}/articles/${a.slug}`,
      lastModified: new Date(a.updatedAt),
      changeFrequency: 'weekly',
      priority: 0.8,
    }))

    const categoryPages: MetadataRoute.Sitemap = categories.docs.map((c) => ({
      url: `${baseUrl}/recipes/category/${c.slug}`,
      lastModified: new Date(c.updatedAt),
      changeFrequency: 'weekly',
      priority: 0.7,
    }))

    const authorPages: MetadataRoute.Sitemap = authors.docs.map((a) => ({
      url: `${baseUrl}/authors/${a.slug}`,
      lastModified: new Date(a.updatedAt),
      changeFrequency: 'monthly',
      priority: 0.6,
    }))

    return [...staticPages, ...recipePages, ...articlePages, ...categoryPages, ...authorPages]
  } catch {
    return staticPages
  }
}
