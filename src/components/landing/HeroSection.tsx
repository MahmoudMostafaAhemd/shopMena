'use client'

import { useEffect, useState } from 'react'
import { useTranslations, useLocale } from 'next-intl'
import { Link } from '@/lib/i18n/navigation'
import { Button } from '@/components/ui/button'
import { ArrowRight, ArrowUpRight, TrendingUp } from 'lucide-react'
import Image from 'next/image'
import { cn } from '@/lib/utils'

export function HeroSection() {
  const t = useTranslations('landing.hero')
  const locale = useLocale()
  const isRtl = locale === 'ar'
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const id = setTimeout(() => setMounted(true), 80)
    return () => clearTimeout(id)
  }, [])

  const reveal = (delay: number) =>
    cn(
      'transition-all duration-700 ease-out',
      mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
    )

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#FAF9F6]">

      {/* Subtle noise texture */}
      <div
        className="absolute inset-0 pointer-events-none z-[1] opacity-[0.022]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
        }}
      />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[56%_44%] min-h-screen">

        {/* ── Left col: text ─────────────────────────────── */}
        <div className="flex flex-col justify-center px-6 lg:ps-16 xl:ps-24 lg:pe-10 pt-28 pb-16 lg:pt-20">

          {/* Overline */}
          <div
            className={cn('flex items-center gap-3 mb-10', reveal(100))}
            style={{ transitionDelay: '100ms' }}
          >
            <div className="h-px w-10 bg-[#C8A97E]" />
            <span className="text-[#C8A97E] text-[10px] font-semibold tracking-[0.3em] uppercase">
              {t('badge')}
            </span>
          </div>

          {/* Headline */}
          <div
            className={cn('mb-8', reveal(200))}
            style={{ transitionDelay: '200ms' }}
          >
            {isRtl ? (
              <h1 className="text-[clamp(2.6rem,5.2vw,5.8rem)] font-black leading-[1.0] tracking-tight text-[#0D0D0D]">
                {t('headline')}
                <span className="block text-[#C8A97E] mt-2">
                  {t('headlineSub')}
                </span>
              </h1>
            ) : (
              <h1>
                <span className="font-display block text-[clamp(3.5rem,6.8vw,8rem)] font-light italic leading-[0.92] text-[#0D0D0D]">
                  {t('headline')}
                </span>
                <span className="font-display block text-[clamp(1.4rem,2.6vw,3rem)] font-semibold leading-[1.2] text-[#C8A97E] tracking-wide mt-3">
                  {t('headlineSub')}
                </span>
              </h1>
            )}
          </div>

          {/* Description */}
          <p
            className={cn('text-[#0D0D0D]/50 text-base lg:text-[1.05rem] leading-relaxed max-w-[420px] mb-10', reveal(320))}
            style={{ transitionDelay: '320ms' }}
          >
            {t('description')}
          </p>

          {/* CTAs */}
          <div
            className={cn('flex flex-wrap items-center gap-3 mb-14', reveal(440))}
            style={{ transitionDelay: '440ms' }}
          >
            <Link href="/signup/creator">
              <Button
                size="lg"
                className="bg-[#0D0D0D] text-[#FAF9F6] hover:bg-[#C8A97E] hover:text-[#0D0D0D] font-semibold px-8 h-12 rounded-none transition-all duration-400 group"
              >
                {t('cta_creator')}
                <ArrowRight className="ms-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
              </Button>
            </Link>
            <Link href="/signup/brand">
              <Button
                size="lg"
                variant="ghost"
                className="text-[#0D0D0D] border border-[#0D0D0D]/18 hover:border-[#0D0D0D]/50 hover:bg-transparent font-medium px-7 h-12 rounded-none transition-all duration-300 group"
              >
                {t('cta_brand')}
                <ArrowUpRight className="ms-2 h-4 w-4 opacity-40 group-hover:opacity-100 transition-opacity" />
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div
            className={cn('flex items-stretch', reveal(560))}
            style={{ transitionDelay: '560ms' }}
          >
            {[
              { value: '500+', label: t('stats.creators') },
              { value: '50+', label: t('stats.brands') },
              { value: '12', label: t('stats.countries') },
            ].map((stat, i) => (
              <div
                key={i}
                className={cn(i > 0 && 'border-s border-[#0D0D0D]/10 ps-6 ms-6')}
              >
                <div className={cn('text-2xl lg:text-3xl font-black text-[#0D0D0D]', !isRtl && 'font-display')}>
                  {stat.value}
                </div>
                <div className="text-[10px] text-[#0D0D0D]/35 uppercase tracking-widest mt-0.5">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Right col: editorial photo ──────────────────── */}
        <div
          className={cn(
            'relative h-[65vw] lg:h-auto transition-all duration-1000 ease-out',
            mounted ? 'opacity-100' : 'opacity-0'
          )}
          style={{ transitionDelay: '150ms' }}
        >
          {/* Photo fills the column */}
          <div className="absolute inset-0 overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=900&q=85&auto=format&fit=crop"
              alt="Creator"
              fill
              priority
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 44vw"
            />
            {/* Gradient vignette at bottom */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D]/35 via-transparent to-transparent" />
            {/* Thin gold accent on inner edge */}
            <div className="absolute top-0 bottom-0 start-0 w-[2px] bg-[#C8A97E]" />
          </div>

          {/* Floating card: earnings */}
          <div
            className={cn(
              'absolute bottom-14 start-0 lg:-start-5 z-20 transition-all duration-700 ease-out animate-float',
              mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            )}
            style={{ transitionDelay: '700ms' }}
          >
            <div className="bg-[#FAF9F6] shadow-2xl border-s-2 border-[#C8A97E] px-5 py-3.5">
              <p className="text-[9px] uppercase tracking-[0.2em] text-[#0D0D0D]/40 mb-1">
                {isRtl ? 'هذا الشهر' : 'This Month'}
              </p>
              <p className="text-2xl font-black text-[#0D0D0D] leading-none">SAR 4,820</p>
              <div className="flex items-center gap-2 mt-2.5">
                <div className="h-1 flex-1 bg-[#0D0D0D]/8 rounded-full overflow-hidden">
                  <div className="h-full w-3/4 bg-[#C8A97E] rounded-full" />
                </div>
                <span className="text-[10px] text-[#C8A97E] font-semibold">75%</span>
              </div>
            </div>
          </div>

          {/* Floating card: notification */}
          <div
            className={cn(
              'absolute top-10 end-4 z-20 transition-all duration-700 ease-out animate-float-alt',
              mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            )}
            style={{ transitionDelay: '820ms' }}
          >
            <div className="bg-[#0D0D0D] text-[#FAF9F6] px-4 py-2.5 shadow-2xl">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-3 h-3 text-[#C8A97E]" />
                <span className="text-[11px] font-medium">
                  {isRtl ? '+٣٢ عملية بيع جديدة' : '+32 new sales today'}
                </span>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Vertical scroll hint */}
      <div
        className={cn(
          'absolute bottom-0 start-1/2 lg:start-[28%] -translate-x-1/2 z-10 transition-all duration-700',
          mounted ? 'opacity-100' : 'opacity-0'
        )}
        style={{ transitionDelay: '1000ms' }}
      >
        <div className="w-px h-10 bg-gradient-to-b from-[#0D0D0D]/20 to-transparent" />
      </div>

    </section>
  )
}
