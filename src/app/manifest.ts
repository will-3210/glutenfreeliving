import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'GlutenFreeLiving',
    short_name: 'GF Living',
    description: 'Gluten-free recipes, nutrition guides, and expert advice.',
    start_url: '/',
    display: 'standalone',
    background_color: '#fdf8f0',
    theme_color: '#3a6b3a',
    icons: [
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'maskable',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
    ],
    categories: ['food', 'health', 'lifestyle'],
  }
}
