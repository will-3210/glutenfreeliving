import type { CollectionConfig } from 'payload'
import { lexicalEditor } from '@payloadcms/richtext-lexical'

export const Authors: CollectionConfig = {
  slug: 'authors',
  admin: {
    useAsTitle: 'name',
    group: 'Content',
  },
  access: {
    read: () => true,
    create: ({ req: { user } }) => !!user,
    update: ({ req: { user } }) => !!user,
    delete: ({ req: { user } }) => user?.role === 'admin',
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      hooks: {
        beforeValidate: [
          ({ value, data }) => {
            if (!value && data?.name) {
              return data.name
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, '-')
                .replace(/(^-|-$)/g, '')
            }
            return value
          },
        ],
      },
    },
    {
      name: 'avatar',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'bio',
      type: 'richText',
      editor: lexicalEditor({}),
    },
    {
      name: 'title',
      type: 'text',
      label: 'Job Title / Role',
      admin: {
        description: 'e.g. "Registered Dietitian", "Food Blogger"',
      },
    },
    {
      name: 'credentials',
      type: 'text',
      label: 'Credentials',
      admin: {
        description: 'e.g. "RD, LD", "MS, CNS"',
      },
    },
    {
      name: 'social',
      type: 'group',
      label: 'Social Media',
      fields: [
        { name: 'instagram', type: 'text' },
        { name: 'twitter', type: 'text' },
        { name: 'pinterest', type: 'text' },
        { name: 'website', type: 'text' },
        { name: 'youtube', type: 'text' },
      ],
    },
    {
      name: 'linkedUser',
      type: 'relationship',
      relationTo: 'users',
      label: 'Linked User Account',
      admin: {
        description: 'Link to a user account if this author can log in',
      },
    },
  ],
  timestamps: true,
}
