import type { CollectionConfig } from 'payload'

export const Newsletter: CollectionConfig = {
  slug: 'newsletter',
  admin: {
    useAsTitle: 'email',
    group: 'Community',
    defaultColumns: ['email', 'name', 'confirmed', 'createdAt'],
  },
  access: {
    read: ({ req: { user } }) => !!user,
    create: () => true,
    update: ({ req: { user } }) => !!user,
    delete: ({ req: { user } }) => user?.role === 'admin',
  },
  fields: [
    {
      name: 'email',
      type: 'email',
      required: true,
      unique: true,
    },
    {
      name: 'name',
      type: 'text',
      label: 'First Name',
    },
    {
      name: 'confirmed',
      type: 'checkbox',
      defaultValue: false,
      label: 'Email Confirmed',
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'source',
      type: 'select',
      options: [
        { label: 'Homepage popup', value: 'homepage_popup' },
        { label: 'Footer form', value: 'footer' },
        { label: 'Recipe page', value: 'recipe_page' },
        { label: 'Article page', value: 'article_page' },
        { label: 'Other', value: 'other' },
      ],
      defaultValue: 'other',
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'tags',
      type: 'array',
      label: 'Interests',
      fields: [
        {
          name: 'tag',
          type: 'text',
        },
      ],
    },
    {
      name: 'unsubscribed',
      type: 'checkbox',
      defaultValue: false,
      label: 'Unsubscribed',
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'unsubscribedAt',
      type: 'date',
      admin: {
        position: 'sidebar',
        readOnly: true,
      },
    },
  ],
  timestamps: true,
}
