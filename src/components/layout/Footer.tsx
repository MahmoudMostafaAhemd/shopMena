'use client'

import { useLocale } from 'next-intl'
import { Link } from '@/lib/i18n/navigation'
import { cn } from '@/lib/utils'
import { Instagram, Twitter, Youtube } from 'lucide-react'

const COLUMNS = {
  product: {
    titleEn: 'Product',
    titleAr: 'المنصة',
    links: [
      { labelEn: 'Features',        labelAr: 'المميزات',             href: '/#features' },
      { labelEn: 'How It Works',    labelAr: 'كيف يعمل',            href: '/#how-it-works' },
      { labelEn: 'Creator Showcase',labelAr: 'نجوم المنصة',         href: '/#creators' },
      { labelEn: 'FAQ',             labelAr: 'الأسئلة الشائعة',     href: '/#faq' },
    ],
  },
  creators: {
    titleEn: 'Creators',
    titleAr: 'المبدعون',
    links: [
      { labelEn: 'Sign Up Free',    labelAr: 'سجل مجاناً',          href: '/signup/creator' },
      { labelEn: 'Explore Brands',  labelAr: 'استكشف العلامات',     href: '/explore' },
      { labelEn: 'Earnings Guide',  labelAr: 'دليل الأرباح',        href: '/signup/creator' },
      { labelEn: 'Dashboard',       labelAr: 'لوحة التحكم',         href: '/login' },
    ],
  },
  brands: {
    titleEn: 'Brands',
    titleAr: 'العلامات التجارية',
    links: [
      { labelEn: 'Join as Brand',   labelAr: 'انضم كعلامة تجارية', href: '/signup/brand' },
      { labelEn: 'Find Creators',   labelAr: 'اعثر على مبدعين',   href: '/explore' },
      { labelEn: 'Affiliate Tools', labelAr: 'أدوات العمولة',      href: '/signup/brand' },
      { labelEn: 'Brand FAQ',       labelAr: 'أسئلة العلامات',     href: '/#faq' },
    ],
  },
  company: {
    titleEn: 'Company',
    titleAr: 'الشركة',
    links: [
      { labelEn: 'About',           labelAr: 'من نحن',              href: '/' },
      { labelEn: 'Blog',            labelAr: 'المدونة',             href: '/' },
      { labelEn: 'Careers',         labelAr: 'وظائف',               href: '/' },
      { labelEn: 'Contact',         labelAr: 'تواصل معنا',          href: '/' },
    ],
  },
}

const SOCIAL = [
  { Icon: Instagram, href: '/', labelEn: 'Instagram', labelAr: 'إنستغرام' },
  { Icon: Twitter,   href: '/', labelEn: 'X / Twitter', labelAr: 'تويتر' },
  { Icon: Youtube,   href: '/', labelEn: 'YouTube', labelAr: 'يوتيوب' },
]

const LEGAL = [
  { labelEn: 'Privacy Policy',  labelAr: 'سياسة الخصوصية', href: '/' },
  { labelEn: 'Terms of Service',labelAr: 'شروط الاستخدام',  href: '/' },
  { labelEn: 'Cookie Policy',   labelAr: 'سياسة الكوكيز',   href: '/' },
]

export function Footer() {
  const locale = useLocale()
  const isRtl = locale === 'ar'

  return (
    <footer className="bg-[#0D0D0D] border-t border-white/[0.06]">
      {/* Main footer */}
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12 pt-16 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-12 lg:gap-20">

          {/* Brand column */}
          <div>
            <Link href="/" className="flex items-center gap-2.5 group mb-5">
              <div className="w-8 h-8 bg-[#C8A97E] flex items-center justify-center text-[#0D0D0D] text-sm font-black group-hover:bg-white transition-colors duration-300">
                S
              </div>
              <span className="font-bold text-white text-base tracking-tight">
                {isRtl ? 'شوب مينا' : 'ShopMena'}
              </span>
            </Link>

            <p className="text-white/30 text-sm leading-relaxed mb-8 max-w-[220px]">
              {isRtl
                ? 'منصة التجارة بالعمولة للمبدعين والعلامات التجارية في منطقة الشرق الأوسط.'
                : 'The affiliate commerce platform built for MENA creators and brands.'}
            </p>

            {/* Social links */}
            <div className="flex items-center gap-3">
              {SOCIAL.map(({ Icon, href, labelEn, labelAr }) => (
                <a
                  key={labelEn}
                  href={href}
                  aria-label={isRtl ? labelAr : labelEn}
                  className="w-8 h-8 border border-white/12 flex items-center justify-center text-white/30 hover:text-[#C8A97E] hover:border-[#C8A97E]/40 transition-all duration-200"
                >
                  <Icon className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
            {Object.entries(COLUMNS).map(([key, col]) => (
              <div key={key}>
                <p className="text-white text-xs font-semibold tracking-[0.15em] uppercase mb-5">
                  {isRtl ? col.titleAr : col.titleEn}
                </p>
                <ul className="flex flex-col gap-3">
                  {col.links.map((link) => (
                    <li key={link.href + (isRtl ? link.labelAr : link.labelEn)}>
                      <Link
                        href={link.href as '/'}
                        className="text-white/30 text-sm hover:text-white/70 transition-colors duration-200"
                      >
                        {isRtl ? link.labelAr : link.labelEn}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/[0.06]">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-12 py-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-white/20 text-xs tracking-widest uppercase order-2 sm:order-1">
              © 2025 ShopMena. {isRtl ? 'جميع الحقوق محفوظة.' : 'All rights reserved.'}
            </p>
            <div className={cn('flex items-center gap-5 order-1 sm:order-2')}>
              {LEGAL.map((item) => (
                <Link
                  key={item.labelEn}
                  href={item.href as '/'}
                  className="text-white/20 text-xs hover:text-white/40 transition-colors duration-200"
                >
                  {isRtl ? item.labelAr : item.labelEn}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
