'use client'

import { useTranslations, useLocale } from 'next-intl'
import { Link } from '@/lib/i18n/navigation'
import { Button } from '@/components/ui/button'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { cn } from '@/lib/utils'

const TRUST_ITEMS_AR = ['مجاني تماماً للمبدعين', 'بدون رسوم إعداد', 'دعم كامل للعربية', 'RTL أصلي']
const TRUST_ITEMS_EN = ['Free for creators', 'No setup fees', 'Full Arabic support', 'Native RTL']

export function CTASection() {
  const t = useTranslations('landing.cta')
  const locale = useLocale()
  const isRtl = locale === 'ar'
  const { ref, isVisible } = useScrollReveal()
  const trustItems = isRtl ? TRUST_ITEMS_AR : TRUST_ITEMS_EN

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      className="bg-[#0D0D0D] relative overflow-hidden py-28 lg:py-44"
    >
      {/* Decorative large typography behind content */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
        aria-hidden
      >
        <span
          className={cn(
            'text-white/[0.025] font-black leading-none whitespace-nowrap',
            isRtl
              ? 'text-[clamp(8rem,18vw,22rem)]'
              : 'font-display italic text-[clamp(8rem,18vw,22rem)]'
          )}
        >
          {isRtl ? 'شوب مينا' : 'ShopMena'}
        </span>
      </div>

      {/* Subtle grid lines */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 inset-x-0 h-px bg-white/5" />
        <div className="absolute bottom-0 inset-x-0 h-px bg-white/5" />
        <div className="absolute inset-y-0 start-1/4 w-px bg-white/[0.04] hidden lg:block" />
        <div className="absolute inset-y-0 end-1/4 w-px bg-white/[0.04] hidden lg:block" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1400px] px-6 lg:px-12 text-center">

        {/* Overline */}
        <div
          className={cn(
            'inline-flex items-center gap-3 mb-10 transition-all duration-700 ease-out',
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          )}
        >
          <div className="h-px w-8 bg-[#C8A97E]" />
          <span className="text-[#C8A97E] text-[10px] font-semibold tracking-[0.35em] uppercase">
            {isRtl ? 'ابدأ اليوم' : 'Get Started'}
          </span>
          <div className="h-px w-8 bg-[#C8A97E]" />
        </div>

        {/* Headline */}
        <h2
          className={cn(
            'text-white text-[clamp(2.8rem,5.5vw,7rem)] font-bold leading-[1.0] mb-7 transition-all duration-700 ease-out',
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8',
            !isRtl && 'font-display italic font-light'
          )}
          style={{ transitionDelay: '150ms' }}
        >
          {t('title')}
        </h2>

        {/* Description */}
        <p
          className={cn(
            'text-white/35 text-base lg:text-lg max-w-lg mx-auto mb-12 leading-relaxed transition-all duration-700 ease-out',
            isVisible ? 'opacity-100' : 'opacity-0'
          )}
          style={{ transitionDelay: '260ms' }}
        >
          {t('description')}
        </p>

        {/* CTAs */}
        <div
          className={cn(
            'flex justify-center flex-wrap gap-4 mb-14 transition-all duration-700 ease-out',
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          )}
          style={{ transitionDelay: '360ms' }}
        >
          <Link href="/signup/creator">
            <Button
              size="lg"
              className="bg-[#C8A97E] text-[#0D0D0D] hover:bg-white hover:text-[#0D0D0D] font-bold px-10 h-12 rounded-none transition-all duration-300 group"
            >
              {t('creator')}
              <ArrowRight className="ms-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
            </Button>
          </Link>
          <Link href="/signup/brand">
            <Button
              size="lg"
              variant="ghost"
              className="border border-white/15 text-white hover:bg-white hover:text-[#0D0D0D] font-medium px-10 h-12 rounded-none transition-all duration-300 group"
            >
              {t('brand')}
              <ArrowUpRight className="ms-2 h-4 w-4 opacity-50 group-hover:opacity-100" />
            </Button>
          </Link>
        </div>

        {/* Trust items */}
        <div
          className={cn(
            'flex flex-wrap justify-center gap-x-8 gap-y-3 transition-all duration-700 ease-out',
            isVisible ? 'opacity-100' : 'opacity-0'
          )}
          style={{ transitionDelay: '460ms' }}
        >
          {trustItems.map((item, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className="w-1 h-1 rounded-full bg-[#C8A97E]" />
              <span className="text-white/30 text-xs tracking-wide">{item}</span>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
