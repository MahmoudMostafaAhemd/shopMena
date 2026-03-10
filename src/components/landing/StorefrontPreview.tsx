'use client'

import { useTranslations, useLocale } from 'next-intl'
import { Link } from '@/lib/i18n/navigation'
import { Button } from '@/components/ui/button'
import { ArrowRight, ShoppingBag, Heart } from 'lucide-react'
import Image from 'next/image'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { cn } from '@/lib/utils'

const PRODUCTS = [
  {
    img: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400&q=80&auto=format&fit=crop',
    key: '1',
  },
  {
    img: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&q=80&auto=format&fit=crop',
    key: '2',
  },
  {
    img: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&q=80&auto=format&fit=crop',
    key: '3',
  },
  {
    img: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400&q=80&auto=format&fit=crop',
    key: '4',
  },
]

export function StorefrontPreview() {
  const t = useTranslations('landing.storefrontPreview')
  const locale = useLocale()
  const isRtl = locale === 'ar'
  const { ref, isVisible } = useScrollReveal()

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      className="bg-[#FAF9F6] py-24 lg:py-36 overflow-hidden"
    >
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Left: text */}
          <div
            className={cn(
              'transition-all duration-700 ease-out',
              isRtl ? 'lg:order-2' : 'lg:order-1',
              isVisible ? 'opacity-100 translate-x-0' : isRtl ? 'opacity-0 translate-x-10' : 'opacity-0 -translate-x-10'
            )}
          >
            <div className="flex items-center gap-3 mb-7">
              <div className="h-px w-10 bg-[#C8A97E]" />
              <span className="text-[#C8A97E] text-[10px] font-semibold tracking-[0.3em] uppercase">
                {t('badge')}
              </span>
            </div>

            <h2
              className={cn(
                'text-[#0D0D0D] text-[clamp(2.4rem,4vw,4.6rem)] font-bold leading-[1.03] mb-6',
                !isRtl && 'font-display italic font-light'
              )}
            >
              {t('title')}
            </h2>

            <p className="text-[#0D0D0D]/45 text-base lg:text-lg leading-relaxed mb-10 max-w-md">
              {t('description')}
            </p>

            {/* Feature pills */}
            <div className="flex flex-wrap gap-3 mb-10">
              {[
                isRtl ? 'رابط قابل للمشاركة' : 'Shareable link',
                isRtl ? 'تحليلات فورية' : 'Live analytics',
                isRtl ? 'دعم RTL كامل' : 'Full RTL support',
              ].map((f) => (
                <span
                  key={f}
                  className="text-xs font-medium text-[#0D0D0D]/55 border border-[#0D0D0D]/12 px-3 py-1.5"
                >
                  {f}
                </span>
              ))}
            </div>

            <Link href="/signup/creator">
              <Button
                size="lg"
                className="bg-[#0D0D0D] text-[#FAF9F6] hover:bg-[#C8A97E] hover:text-[#0D0D0D] font-semibold px-8 h-12 rounded-none transition-all duration-300 group"
              >
                {t('cta')}
                <ArrowRight className="ms-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
              </Button>
            </Link>
          </div>

          {/* Right: storefront mockup */}
          <div
            className={cn(
              'transition-all duration-700 ease-out',
              isRtl ? 'lg:order-1' : 'lg:order-2',
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            )}
            style={{ transitionDelay: '150ms' }}
          >
            {/* Browser chrome */}
            <div className="bg-white shadow-[0_20px_80px_rgba(0,0,0,0.12)] border border-[#0D0D0D]/8">
              {/* Browser top bar */}
              <div className="flex items-center gap-3 px-4 py-3 border-b border-[#0D0D0D]/6 bg-[#FAF9F6]">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
                </div>
                <div className="flex-1 bg-[#0D0D0D]/6 rounded-sm py-1 px-3 text-[10px] text-[#0D0D0D]/35 font-mono truncate">
                  shopmena.com/{t('handle')}
                </div>
              </div>

              {/* Storefront content */}
              <div className="p-4 lg:p-5">
                {/* Creator header */}
                <div className="flex items-center gap-3 mb-5 pb-4 border-b border-[#0D0D0D]/6">
                  <div className="w-10 h-10 rounded-full overflow-hidden shrink-0 border-2 border-[#C8A97E]/30">
                    <Image
                      src="https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=80&q=80&auto=format&fit=crop&crop=face"
                      alt="Creator"
                      width={40}
                      height={40}
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[#0D0D0D] font-semibold text-sm leading-tight">
                      {isRtl ? 'سارة العمري' : 'Sarah Al-Omari'}
                    </p>
                    <p className="text-[#0D0D0D]/40 text-[11px]">{t('handle')} · {t('followers')}</p>
                  </div>
                  <div className="shrink-0 flex items-center gap-1.5 bg-[#C8A97E]/10 px-2.5 py-1">
                    <ShoppingBag className="w-3 h-3 text-[#C8A97E]" />
                    <span className="text-[10px] font-semibold text-[#C8A97E]">
                      {isRtl ? 'تسوق' : 'Shop'}
                    </span>
                  </div>
                </div>

                {/* Product grid */}
                <div className="grid grid-cols-2 gap-2.5">
                  {PRODUCTS.map((p, i) => (
                    <div
                      key={p.key}
                      className="group cursor-pointer"
                      style={{ animationDelay: `${i * 80}ms` }}
                    >
                      <div className="relative aspect-[4/5] overflow-hidden bg-[#0D0D0D]/4 mb-2">
                        <Image
                          src={p.img}
                          alt={`Product ${p.key}`}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                          sizes="(max-width: 768px) 50vw, 20vw"
                        />
                        <button className="absolute top-2 end-2 w-6 h-6 bg-white/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                          <Heart className="w-3 h-3 text-[#0D0D0D]/50" />
                        </button>
                      </div>
                      <p className="text-[#0D0D0D] text-[11px] font-medium leading-tight mb-0.5 truncate">
                        {t(`products.${p.key}.name` as 'badge')}
                      </p>
                      <p className="text-[#C8A97E] text-[10px] font-semibold">
                        {t(`products.${p.key}.price` as 'badge')}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Earnings badge */}
                <div className="mt-4 pt-3.5 border-t border-[#0D0D0D]/6 flex items-center justify-between">
                  <span className="text-[10px] text-[#0D0D0D]/30 uppercase tracking-widest">
                    {isRtl ? 'أرباح اليوم' : "Today's earnings"}
                  </span>
                  <span className="text-sm font-black text-[#0D0D0D]">SAR 340</span>
                </div>
              </div>
            </div>

            {/* Floating stats card */}
            <div className="mt-4 ms-auto me-4 w-fit bg-[#0D0D0D] px-4 py-2.5 shadow-xl animate-float-alt">
              <div className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-[#C8A97E] animate-pulse" />
                <span className="text-white text-[11px] font-medium">
                  {isRtl ? '٣ عمليات شراء هذه الساعة' : '3 purchases this hour'}
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
