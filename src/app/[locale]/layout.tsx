import type { Metadata } from 'next'
import { NextIntlClientProvider } from 'next-intl'
import { getMessages, setRequestLocale } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { Inter, Cairo, Cormorant_Garamond } from 'next/font/google'
import { routing } from '@/lib/i18n/routing'
import { DirectionProvider } from '@/components/layout/DirectionProvider'
import { Toaster } from '@/components/ui/sonner'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  variable: '--font-cairo',
  display: 'swap',
})

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'ShopMena — Creator Affiliate Commerce for MENA',
    template: '%s | ShopMena',
  },
  description:
    'ShopMena connects creators with brands for affiliate commerce across the MENA region.',
  keywords: ['affiliate', 'creator', 'MENA', 'commerce', 'influencer', 'shopping'],
  openGraph: {
    type: 'website',
    locale: 'ar_SA',
    alternateLocale: 'en_US',
    siteName: 'ShopMena',
  },
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params

  if (!routing.locales.includes(locale as 'en' | 'ar')) {
    notFound()
  }

  setRequestLocale(locale)
  const messages = await getMessages()

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <DirectionProvider locale={locale} fontVars={`${inter.variable} ${cairo.variable} ${cormorant.variable}`}>
        {children}
      </DirectionProvider>
      <Toaster richColors position="top-center" />
    </NextIntlClientProvider>
  )
}
