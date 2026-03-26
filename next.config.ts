import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'tdsqtmuqjxyehzyowjyx.supabase.co',
        pathname: '/storage/v1/object/public/**',
      },
      {
        protocol: 'https',
        hostname: '*.supabase.co',
        pathname: '/storage/v1/object/public/**',
      },
      // Wayback Machine images from scraped data
      {
        protocol: 'https',
        hostname: 'web.archive.org',
      },
      {
        protocol: 'https',
        hostname: 'cdn.glutenfreeliving.com',
      },
    ],
  },
  async redirects() {
    return [
      {
        source: '/recipes/:mealType(breakfast|lunch-dinner|snacks-sides|desserts|breads-baking|soups-salads|drinks-smoothies)',
        destination: '/recipes/category/:mealType',
        permanent: true,
      },
    ]
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        ],
      },
    ]
  },
}

// devBundleServerPackages: true is needed in dev so Payload reads env vars correctly
// In production Next.js loads env vars normally so we don't need it
export default withPayload(nextConfig, {
  devBundleServerPackages: process.env.NODE_ENV === 'development',
})
