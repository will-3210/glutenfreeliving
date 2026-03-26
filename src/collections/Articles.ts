import type { CollectionConfig } from 'payload'
import { lexicalEditor } from '@payloadcms/richtext-lexical'

export const Articles: CollectionConfig = {
  slug: 'articles',
  admin: {
    useAsTitle: 'title',
    group: 'Content',
    defaultColumns: ['title', 'category', 'author', 'publishedAt', '_status'],
    preview: (doc) => {
      return `${process.env.NEXT_PUBLIC_SERVER_URL}/articles/${doc.slug}`
    },
  },
  access: {
    read: ({ req: { user } }) => {
      if (user) return true
      return { _status: { equals: 'published' } }
    },
    create: ({ req: { user } }) => !!user,
    update: ({ req: { user } }) => !!user,
    delete: ({ req: { user } }) => user?.role === 'admin',
  },
  versions: { drafts: { autosave: { interval: 375 } } },
  fields: [
    { name: 'title', type: 'text', required: true },
    {
      name: 'slug', type: 'text', required: true, unique: true,
      admin: { position: 'sidebar' },
      hooks: {
        beforeValidate: [({ value, data }) => {
          if (!value && data?.title) {
            return data.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
          }
          return value
        }],
      },
    },
    {
      name: 'excerpt', type: 'textarea', required: true,
      admin: { description: 'Short summary for cards and SEO (150-160 chars ideal)' },
    },
    { name: 'featuredImage', type: 'upload', relationTo: 'media' },  // not required
    {
      name: 'category', type: 'relationship', relationTo: 'categories',
      admin: { position: 'sidebar' },
    },
    { name: 'tags', type: 'relationship', relationTo: 'tags', hasMany: true, admin: { position: 'sidebar' } },
    {
      name: 'author', type: 'relationship', relationTo: 'authors',
      admin: { position: 'sidebar' },
    },
    { name: 'content', type: 'richText', editor: lexicalEditor({}) },  // not required
    { name: 'relatedRecipes', type: 'relationship', relationTo: 'recipes', hasMany: true, label: 'Related Recipes' },
    { name: 'relatedArticles', type: 'relationship', relationTo: 'articles', hasMany: true, label: 'Related Articles' },
    {
      name: 'articleType', type: 'select',
      options: [
        { label: 'Guide', value: 'guide' },
        { label: 'News', value: 'news' },
        { label: 'Review', value: 'review' },
        { label: 'Opinion', value: 'opinion' },
        { label: 'Interview', value: 'interview' },
        { label: 'Tips & Tricks', value: 'tips' },
      ],
      defaultValue: 'guide',
      admin: { position: 'sidebar' },
    },
    {
      name: 'seo', type: 'group', label: 'SEO', admin: { position: 'sidebar' },
      fields: [
        { name: 'metaTitle', type: 'text' },
        { name: 'metaDescription', type: 'textarea' },
        { name: 'ogImage', type: 'upload', relationTo: 'media' },
      ],
    },
    { name: 'publishedAt', type: 'date', admin: { position: 'sidebar', date: { pickerAppearance: 'dayAndTime' } } },
    { name: 'featured', type: 'checkbox', label: 'Featured Article', defaultValue: false, admin: { position: 'sidebar' } },
    { name: 'viewCount', type: 'number', defaultValue: 0, admin: { position: 'sidebar', readOnly: true } },
  ],
  hooks: {
    beforeChange: [({ data }) => {
      if (data._status === 'published' && !data.publishedAt) {
        data.publishedAt = new Date().toISOString()
      }
      return data
    }],
  },
  timestamps: true,
}
