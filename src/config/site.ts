export const siteConfig = {
  name: 'ShopMena',
  nameAr: 'شوب مينا',
  description: 'The creator affiliate commerce platform for MENA',
  descriptionAr: 'منصة التسويق بالعمولة للمبدعين في منطقة الشرق الأوسط وشمال أفريقيا',
  url: process.env.NEXT_PUBLIC_APP_URL ?? 'https://shopmena.com',
  ogImage: '/og.png',
  links: {
    twitter: 'https://twitter.com/shopmena',
    instagram: 'https://instagram.com/shopmena',
  },
  locales: ['en', 'ar'] as const,
  defaultLocale: 'ar' as const,
}

export type SiteLocale = (typeof siteConfig.locales)[number]
