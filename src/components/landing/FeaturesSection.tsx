'use client'

import { useTranslations, useLocale } from 'next-intl'
import { Store, Globe, BarChart3, Wallet, Languages, Handshake } from 'lucide-react'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { cn } from '@/lib/utils'

const FEATURES = [
  { key: 'storefront', Icon: Store },
  { key: 'geo', Icon: Globe },
  { key: 'analytics', Icon: BarChart3 },
  { key: 'payments', Icon: Wallet },
  { key: 'rtl', Icon: Languages },
  { key: 'brands', Icon: Handshake },
] as const

export function FeaturesSection() {
  const t = useTranslations('landing.features')
  const locale = useLocale()
  const isRtl = locale === 'ar'
  const { ref, isVisible } = useScrollReveal()

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      className="bg-[#0D0D0D] py-24 lg:py-36 overflow-hidden"
    >
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12">

        {/* Section header */}
        <div
          className={cn(
            'mb-16 lg:mb-20 max-w-2xl transition-all duration-700 ease-out',
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          )}
        >
          <div className="flex items-center gap-3 mb-7">
            <div className="h-px w-10 bg-[#C8A97E]" />
            <span className="text-[#C8A97E] text-[10px] font-semibold tracking-[0.3em] uppercase">
              {isRtl ? 'المميزات' : 'Platform'}
            </span>
          </div>
          <h2
            className={cn(
              'text-white text-[clamp(2.5rem,4.5vw,5rem)] font-bold leading-[1.03] mb-5',
              !isRtl && 'font-display italic font-light'
            )}
          >
            {t('title')}
          </h2>
          <p className="text-white/35 text-base lg:text-lg leading-relaxed">
            {t('subtitle')}
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/[0.06]">
          {FEATURES.map(({ key, Icon }, i) => (
            <div
              key={key}
              className={cn(
                'relative bg-[#0D0D0D] p-8 group hover:bg-[#0f0f0f] transition-all duration-700 ease-out',
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              )}
              style={{ transitionDelay: isVisible ? `${i * 70}ms` : '0ms' }}
            >
              {/* Gold top border on hover */}
              <div className="absolute top-0 start-0 end-0 h-[1.5px] bg-[#C8A97E] scale-x-0 group-hover:scale-x-100 transition-transform duration-400 origin-start" />

              {/* Large ghost number */}
              <div className="absolute top-5 end-6 text-[5rem] font-black text-white/[0.04] leading-none select-none pointer-events-none">
                {String(i + 1).padStart(2, '0')}
              </div>

              {/* Icon */}
              <div className="mb-6 inline-flex p-2.5 border border-white/10 group-hover:border-[#C8A97E]/35 transition-colors duration-300">
                <Icon className="w-5 h-5 text-[#C8A97E]" />
              </div>

              {/* Text */}
              <h3 className="text-white font-semibold text-lg mb-2.5 leading-snug">
                {t(`items.${key}.title` as 'title')}
              </h3>
              <p className="text-white/35 text-sm leading-relaxed">
                {t(`items.${key}.description` as 'title')}
              </p>

              {/* Hover dot indicator */}
              <div className="mt-7 flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-all duration-300">
                <div className="h-px w-5 bg-[#C8A97E]" />
                <div className="w-1 h-1 rounded-full bg-[#C8A97E]" />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
