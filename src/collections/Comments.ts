import type { CollectionConfig } from 'payload'

export const Comments: CollectionConfig = {
  slug: 'comments',
  admin: {
    useAsTitle: 'authorName',
    group: 'Community',
    defaultColumns: ['authorName', 'recipe', 'article', 'approved', 'createdAt'],
  },
  access: {
    read: ({ req: { user } }) => {
      if (user) return true
      return { approved: { equals: true } }
    },
    create: () => true,
    update: ({ req: { user } }) => !!user,
    delete: ({ req: { user } }) => !!user,
  },
  fields: [
    {
      name: 'authorName',
      type: 'text',
      required: true,
      label: 'Name',
    },
    {
      name: 'authorEmail',
      type: 'email',
      required: true,
      label: 'Email',
      admin: {
        description: 'Not shown publicly',
      },
    },
    {
      name: 'content',
      type: 'textarea',
      required: true,
      label: 'Comment',
    },
    {
      name: 'rating',
      type: 'number',
      label: 'Rating (1-5)',
      min: 1,
      max: 5,
    },
    {
      name: 'recipe',
      type: 'relationship',
      relationTo: 'recipes',
      admin: {
        description: 'Leave blank if comment is on an article',
      },
    },
    {
      name: 'article',
      type: 'relationship',
      relationTo: 'articles',
      admin: {
        description: 'Leave blank if comment is on a recipe',
      },
    },
    {
      name: 'approved',
      type: 'checkbox',
      defaultValue: false,
      label: 'Approved',
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'spam',
      type: 'checkbox',
      defaultValue: false,
      label: 'Mark as Spam',
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'ip',
      type: 'text',
      admin: {
        readOnly: true,
        position: 'sidebar',
      },
    },
  ],
  hooks: {
    beforeChange: [
      ({ data, req }) => {
        if (req.headers) {
          const forwarded = req.headers['x-forwarded-for']
          data.ip = Array.isArray(forwarded) ? forwarded[0] : forwarded || ''
        }
        return data
      },
    ],
  },
  timestamps: true,
}
