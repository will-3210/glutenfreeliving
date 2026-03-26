import type { GlobalConfig } from 'payload'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  admin: {
    group: 'Settings',
  },
  access: {
    read: () => true,
    update: ({ req: { user } }) => user?.role === 'admin',
  },
  fields: [
    {
      name: 'siteName',
      type: 'text',
      defaultValue: 'GlutenFreeLiving',
      required: true,
    },
    {
      name: 'tagline',
      type: 'text',
      defaultValue: 'Delicious gluten-free recipes and expert nutrition guidance',
    },
    {
      name: 'logo',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'favicon',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'defaultOgImage',
      type: 'upload',
      relationTo: 'media',
      label: 'Default OG Image',
    },
    {
      name: 'seo',
      type: 'group',
      label: 'Default SEO',
      fields: [
        {
          name: 'metaTitle',
          type: 'text',
          defaultValue: 'GlutenFreeLiving — Gluten-Free Recipes & Nutrition',
        },
        {
          name: 'metaDescription',
          type: 'textarea',
          defaultValue: 'Discover hundreds of delicious gluten-free recipes, expert nutrition advice, and tips for living well without gluten.',
        },
      ],
    },
    {
      name: 'social',
      type: 'group',
      label: 'Social Media Links',
      fields: [
        { name: 'instagram', type: 'text' },
        { name: 'pinterest', type: 'text' },
        { name: 'facebook', type: 'text' },
        { name: 'twitter', type: 'text' },
        { name: 'youtube', type: 'text' },
        { name: 'tiktok', type: 'text' },
      ],
    },
    {
      name: 'contact',
      type: 'group',
      label: 'Contact Information',
      fields: [
        { name: 'email', type: 'email' },
        { name: 'phone', type: 'text' },
      ],
    },
    {
      name: 'analytics',
      type: 'group',
      label: 'Analytics',
      fields: [
        {
          name: 'googleAnalyticsId',
          type: 'text',
          label: 'Google Analytics ID',
        },
        {
          name: 'googleTagManagerId',
          type: 'text',
          label: 'Google Tag Manager ID',
        },
      ],
    },
    {
      name: 'scripts',
      type: 'group',
      label: 'Custom Scripts',
      fields: [
        {
          name: 'headScripts',
          type: 'textarea',
          label: 'Head Scripts',
          admin: { description: 'Injected into <head>' },
        },
        {
          name: 'bodyScripts',
          type: 'textarea',
          label: 'Body Scripts',
          admin: { description: 'Injected before </body>' },
        },
      ],
    },
    {
      name: 'footer',
      type: 'group',
      label: 'Footer',
      fields: [
        {
          name: 'copyrightText',
          type: 'text',
          defaultValue: '© 2024 GlutenFreeLiving. All rights reserved.',
        },
        {
          name: 'disclaimerText',
          type: 'textarea',
          defaultValue: 'This website provides general information and is not a substitute for professional medical advice.',
        },
      ],
    },
  ],
}
