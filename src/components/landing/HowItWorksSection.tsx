'use client'

import { useTranslations, useLocale } from 'next-intl'
import { UserPlus, Link2, TrendingUp } from 'lucide-react'
import Image from 'next/image'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { cn } from '@/lib/utils'

const STEP_ICONS = [UserPlus, Link2, TrendingUp] as const

const STEP_IMAGES = [
  'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=600&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=600&q=80&auto=format&fit=crop',
]

export function HowItWorksSection() {
  const t = useTranslations('landing.howItWorks')
  const locale = useLocale()
  const isRtl = locale === 'ar'
  const { ref, isVisible } = useScrollReveal()

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      className="bg-[#FAF9F6] py-24 lg:py-36 overflow-hidden"
    >
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12">

        {/* Header */}
        <div
          className={cn(
            'mb-16 lg:mb-20 transition-all duration-700 ease-out',
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          )}
        >
          <div className="flex items-center gap-3 mb-7">
            <div className="h-px w-10 bg-[#C8A97E]" />
            <span className="text-[#C8A97E] text-[10px] font-semibold tracking-[0.3em] uppercase">
              {t('title')}
            </span>
          </div>
          <h2
            className={cn(
              'text-[#0D0D0D] text-[clamp(2.5rem,4.2vw,4.8rem)] font-bold leading-[1.03] max-w-2xl',
              !isRtl && 'font-display italic font-light'
            )}
          >
            {t('subtitle')}
          </h2>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {([1, 2, 3] as const).map((stepNum, i) => {
            const Icon = STEP_ICONS[i]
            return (
              <div
                key={stepNum}
                className={cn(
                  'group relative transition-all duration-700 ease-out',
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                )}
                style={{ transitionDelay: isVisible ? `${i * 140}ms` : '0ms' }}
              >
                {/* Connecting line to next step */}
                {i < 2 && (
                  <div className="hidden md:block absolute top-[37.5%] -end-3 lg:-end-4 w-6 lg:w-8 h-px z-10">
                    <div className="w-full h-full border-t border-dashed border-[#C8A97E]/40" />
                  </div>
                )}
                {/* Image container */}
                <div className="relative overflow-hidden aspect-[4/3] mb-6">
                  <Image
                    src={STEP_IMAGES[i]}
                    alt={`Step ${stepNum}`}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  {/* Dark overlay */}
                  <div className="absolute inset-0 bg-[#0D0D0D]/20 group-hover:bg-[#0D0D0D]/10 transition-colors duration-500" />
                  {/* Step badge */}
                  <div className="absolute bottom-0 start-0 bg-[#0D0D0D] text-[#C8A97E] px-4 py-2 text-xs font-black tracking-[0.2em] uppercase">
                    0{stepNum}
                  </div>
                  {/* Gold accent */}
                  <div className="absolute top-0 start-0 end-0 h-[2px] bg-[#C8A97E] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-start" />
                </div>

                {/* Icon + text */}
                <div className="mb-4 inline-flex p-2 border border-[#0D0D0D]/12 group-hover:border-[#C8A97E]/50 transition-colors duration-300">
                  <Icon className="w-4 h-4 text-[#C8A97E]" />
                </div>

                <h3 className="text-[#0D0D0D] font-bold text-xl mb-2.5 leading-snug">
                  {t(`steps.${stepNum}.title` as 'title')}
                </h3>
                <p className="text-[#0D0D0D]/45 text-sm leading-relaxed">
                  {t(`steps.${stepNum}.description` as 'title')}
                </p>
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
