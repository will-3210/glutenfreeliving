import type { GlobalConfig } from 'payload'

export const Homepage: GlobalConfig = {
  slug: 'homepage',
  admin: {
    group: 'Settings',
  },
  access: {
    read: () => true,
    update: ({ req: { user } }) => !!user,
  },
  fields: [
    {
      name: 'hero',
      type: 'group',
      label: 'Hero Section',
      fields: [
        { name: 'headline', type: 'text', defaultValue: 'Gluten-Free Living, Made Delicious' },
        { name: 'subheadline', type: 'textarea', defaultValue: 'Hundreds of tested recipes, expert nutrition guidance, and a community that gets it.' },
        {
          name: 'ctaPrimary',
          type: 'group',
          fields: [
            { name: 'label', type: 'text', defaultValue: 'Browse Recipes' },
            { name: 'href', type: 'text', defaultValue: '/recipes' },
          ],
        },
        {
          name: 'ctaSecondary',
          type: 'group',
          fields: [
            { name: 'label', type: 'text', defaultValue: 'Read Our Guide' },
            { name: 'href', type: 'text', defaultValue: '/articles/beginners-guide' },
          ],
        },
        {
          name: 'heroImage',
          type: 'upload',
          relationTo: 'media',
        },
      ],
    },
    {
      name: 'featuredRecipes',
      type: 'relationship',
      relationTo: 'recipes',
      hasMany: true,
      label: 'Featured Recipes (Homepage)',
      admin: {
        description: 'Select up to 6 recipes to feature on the homepage',
      },
    },
    {
      name: 'featuredArticles',
      type: 'relationship',
      relationTo: 'articles',
      hasMany: true,
      label: 'Featured Articles (Homepage)',
    },
    {
      name: 'newsletterSection',
      type: 'group',
      label: 'Newsletter Section',
      fields: [
        { name: 'headline', type: 'text', defaultValue: 'Join 50,000+ Gluten-Free Foodies' },
        { name: 'subtext', type: 'textarea', defaultValue: 'Get weekly recipes, shopping guides, and nutrition tips delivered straight to your inbox.' },
        { name: 'buttonLabel', type: 'text', defaultValue: 'Subscribe Free' },
      ],
    },
    {
      name: 'stats',
      type: 'array',
      label: 'Stats Bar',
      fields: [
        { name: 'value', type: 'text', required: true },
        { name: 'label', type: 'text', required: true },
      ],
    },
  ],
}
