import type { NextConfig } from 'next'
import createNextIntlPlugin from 'next-intl/plugin'

const withNextIntl = createNextIntlPlugin('./src/lib/i18n/request.ts')

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // /@handle → /ar/handle (default locale)
      { source: '/@:handle', destination: '/ar/:handle', permanent: false },
      // /en/@handle → /en/handle
      { source: '/en/@:handle', destination: '/en/:handle', permanent: false },
      // /ar/@handle → /ar/handle
      { source: '/ar/@:handle', destination: '/ar/:handle', permanent: false },
    ]
  },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: '**.supabase.co' },
      { protocol: 'https', hostname: '**.supabase.in' },
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'via.placeholder.com' },
      { protocol: 'https', hostname: '**.amazonaws.com' },
    ],
  },
}

export default withNextIntl(nextConfig)
