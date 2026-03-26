import type { CollectionConfig } from 'payload'
import { lexicalEditor } from '@payloadcms/richtext-lexical'

export const Recipes: CollectionConfig = {
  slug: 'recipes',
  admin: {
    useAsTitle: 'title',
    group: 'Content',
    defaultColumns: ['title', 'category', 'difficulty', 'publishedAt', '_status'],
    preview: (doc) => `${process.env.NEXT_PUBLIC_SERVER_URL}/recipes/${doc.slug}`,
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
      admin: { position: 'sidebar', description: 'URL-friendly identifier (auto-generated from title)' },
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
      name: 'description', type: 'textarea', required: true,
      admin: { description: 'Short description for cards and SEO meta description (150-160 chars)' },
    },
    { name: 'featuredImage', type: 'upload', relationTo: 'media' },  // not required
    { name: 'category', type: 'relationship', relationTo: 'categories', admin: { position: 'sidebar' } },
    { name: 'tags', type: 'relationship', relationTo: 'tags', hasMany: true, admin: { position: 'sidebar' } },
    { name: 'author', type: 'relationship', relationTo: 'authors', admin: { position: 'sidebar' } },
    {
      type: 'row',
      fields: [
        { name: 'prepTime', type: 'number', label: 'Prep Time (minutes)', min: 0 },
        { name: 'cookTime', type: 'number', label: 'Cook Time (minutes)', min: 0 },
        { name: 'totalTime', type: 'number', label: 'Total Time (minutes)', admin: { description: 'Leave blank to auto-calculate' } },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'servings', type: 'number', label: 'Servings', min: 1, defaultValue: 4 },
        {
          name: 'difficulty', type: 'select',
          options: [
            { label: 'Easy', value: 'easy' },
            { label: 'Medium', value: 'medium' },
            { label: 'Hard', value: 'hard' },
          ],
          defaultValue: 'easy',
        },
        { name: 'cuisine', type: 'text', label: 'Cuisine Type' },
      ],
    },
    {
      name: 'dietaryInfo', type: 'group', label: 'Dietary Information',
      fields: [{
        type: 'row',
        fields: [
          { name: 'glutenFree', type: 'checkbox', label: 'Gluten Free', defaultValue: true },
          { name: 'dairyFree', type: 'checkbox', label: 'Dairy Free' },
          { name: 'vegan', type: 'checkbox', label: 'Vegan' },
          { name: 'vegetarian', type: 'checkbox', label: 'Vegetarian' },
          { name: 'nutFree', type: 'checkbox', label: 'Nut Free' },
          { name: 'eggFree', type: 'checkbox', label: 'Egg Free' },
          { name: 'soySee', type: 'checkbox', label: 'Soy Free' },
          { name: 'lowFodmap', type: 'checkbox', label: 'Low FODMAP' },
        ],
      }],
    },
    {
      name: 'nutrition', type: 'group', label: 'Nutrition (per serving)',
      admin: { description: 'Optional — leave blank if unknown' },
      fields: [{
        type: 'row',
        fields: [
          { name: 'calories', type: 'number', label: 'Calories' },
          { name: 'protein', type: 'number', label: 'Protein (g)' },
          { name: 'carbs', type: 'number', label: 'Carbs (g)' },
          { name: 'fat', type: 'number', label: 'Fat (g)' },
          { name: 'fiber', type: 'number', label: 'Fiber (g)' },
          { name: 'sugar', type: 'number', label: 'Sugar (g)' },
        ],
      }],
    },
    {
      name: 'ingredients', type: 'array', label: 'Ingredients',
      fields: [
        { name: 'section', type: 'text', label: 'Section Header (optional)', admin: { description: 'e.g. "For the sauce"' } },
        {
          name: 'items', type: 'array', label: 'Items',
          fields: [
            { name: 'amount', type: 'text', label: 'Amount' },
            { name: 'unit', type: 'text', label: 'Unit' },
            { name: 'ingredient', type: 'text', label: 'Ingredient', required: true },
            { name: 'notes', type: 'text', label: 'Notes' },
          ],
        },
      ],
    },
    {
      name: 'instructions', type: 'array', label: 'Instructions',
      fields: [
        { name: 'step', type: 'textarea', required: true, label: 'Step' },
        { name: 'image', type: 'upload', relationTo: 'media', label: 'Step Image (optional)' },
        { name: 'tip', type: 'text', label: 'Pro Tip (optional)' },
      ],
    },
    { name: 'notes', type: 'richText', editor: lexicalEditor({}), label: 'Recipe Notes & Tips' },
    { name: 'content', type: 'richText', editor: lexicalEditor({}), label: 'Full Article Content' },
    {
      name: 'seo', type: 'group', label: 'SEO', admin: { position: 'sidebar' },
      fields: [
        { name: 'metaTitle', type: 'text', label: 'Meta Title' },
        { name: 'metaDescription', type: 'textarea', label: 'Meta Description' },
        { name: 'ogImage', type: 'upload', relationTo: 'media', label: 'OG Image' },
      ],
    },
    { name: 'publishedAt', type: 'date', admin: { position: 'sidebar', date: { pickerAppearance: 'dayAndTime' } } },
    { name: 'featured', type: 'checkbox', label: 'Featured Recipe', defaultValue: false, admin: { position: 'sidebar' } },
    { name: 'viewCount', type: 'number', defaultValue: 0, admin: { position: 'sidebar', readOnly: true } },
  ],
  hooks: {
    beforeChange: [({ data }) => {
      if (!data.totalTime && (data.prepTime || data.cookTime)) {
        data.totalTime = (data.prepTime || 0) + (data.cookTime || 0)
      }
      if (data._status === 'published' && !data.publishedAt) {
        data.publishedAt = new Date().toISOString()
      }
      return data
    }],
  },
  timestamps: true,
}
