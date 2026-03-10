'use client'

import { useState } from 'react'
import Image from 'next/image'
import { useLocale } from 'next-intl'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { cn } from '@/lib/utils'
import { Link } from '@/lib/i18n/navigation'

type FilterKey = 'all' | 'fashion' | 'beauty' | 'lifestyle' | 'luxury'

const CREATORS = [
  {
    nameAr: 'سارة العمري',
    nameEn: 'Sarah Al-Omari',
    handle: '@sarah.style',
    nicheAr: 'موضة',
    nicheEn: 'Fashion',
    filter: 'fashion' as FilterKey,
    earnings: 'SAR 12,400',
    img: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=600&q=80&auto=format&fit=crop&crop=face',
  },
  {
    nameAr: 'ليلى الحسن',
    nameEn: 'Leila Al-Hassan',
    handle: '@leilacreates',
    nicheAr: 'جمال',
    nicheEn: 'Beauty',
    filter: 'beauty' as FilterKey,
    earnings: 'AED 8,920',
    img: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=600&q=80&auto=format&fit=crop&crop=face',
  },
  {
    nameAr: 'نور المنصور',
    nameEn: 'Nour Al-Mansour',
    handle: '@nourstyle',
    nicheAr: 'أسلوب حياة',
    nicheEn: 'Lifestyle',
    filter: 'lifestyle' as FilterKey,
    earnings: 'SAR 9,150',
    img: 'https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?w=600&q=80&auto=format&fit=crop&crop=face',
  },
  {
    nameAr: 'دانا الصالح',
    nameEn: 'Dana Al-Saleh',
    handle: '@danacurates',
    nicheAr: 'موضة فاخرة',
    nicheEn: 'Luxury Fashion',
    filter: 'luxury' as FilterKey,
    earnings: 'SAR 15,700',
    img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&q=80&auto=format&fit=crop&crop=face',
  },
  {
    nameAr: 'ريم الفارس',
    nameEn: 'Reem Al-Faris',
    handle: '@reemstyle',
    nicheAr: 'جمال',
    nicheEn: 'Beauty',
    filter: 'beauty' as FilterKey,
    earnings: 'AED 11,200',
    img: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=600&q=80&auto=format&fit=crop&crop=face',
  },
  {
    nameAr: 'هند الشمري',
    nameEn: 'Hind Al-Shammari',
    handle: '@hindcreates',
    nicheAr: 'فاخر',
    nicheEn: 'Luxury',
    filter: 'luxury' as FilterKey,
    earnings: 'SAR 18,300',
    img: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=600&q=80&auto=format&fit=crop&crop=face',
  },
]

const FILTERS: { key: FilterKey; labelEn: string; labelAr: string }[] = [
  { key: 'all',      labelEn: 'All',      labelAr: 'الكل' },
  { key: 'fashion',  labelEn: 'Fashion',  labelAr: 'موضة' },
  { key: 'beauty',   labelEn: 'Beauty',   labelAr: 'جمال' },
  { key: 'lifestyle',labelEn: 'Lifestyle',labelAr: 'أسلوب حياة' },
  { key: 'luxury',   labelEn: 'Luxury',   labelAr: 'فاخر' },
]

export function CreatorShowcase() {
  const locale = useLocale()
  const isRtl = locale === 'ar'
  const { ref, isVisible } = useScrollReveal()
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all')

  const filtered = activeFilter === 'all'
    ? CREATORS
    : CREATORS.filter(c => c.filter === activeFilter)

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      className="bg-[#0D0D0D] py-24 lg:py-36"
    >
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12">

        {/* Header */}
        <div
          className={cn(
            'mb-10 lg:mb-12 flex flex-col md:flex-row md:items-end md:justify-between gap-6 transition-all duration-700 ease-out',
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          )}
        >
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-10 bg-[#C8A97E]" />
              <span className="text-[#C8A97E] text-[10px] font-semibold tracking-[0.3em] uppercase">
                {isRtl ? 'المبدعون' : 'Creators'}
              </span>
            </div>
            <h2
              className={cn(
                'text-white text-[clamp(2.5rem,4.5vw,5rem)] font-bold leading-[1.03]',
                !isRtl && 'font-display italic font-light'
              )}
            >
              {isRtl ? 'نجوم المنصة' : 'Meet Our Stars'}
            </h2>
          </div>
          <Link
            href="/explore"
            className="group flex items-center gap-2 text-white/40 hover:text-[#C8A97E] text-sm font-medium transition-colors duration-300 shrink-0"
          >
            <span>{isRtl ? 'استكشاف الكل' : 'Explore all'}</span>
            <div className="h-px w-8 bg-current group-hover:w-12 transition-all duration-300" />
          </Link>
        </div>

        {/* Filter tabs */}
        <div
          className={cn(
            'flex flex-wrap gap-2 mb-8 transition-all duration-700 ease-out',
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          )}
          style={{ transitionDelay: '100ms' }}
        >
          {FILTERS.map(f => (
            <button
              key={f.key}
              onClick={() => setActiveFilter(f.key)}
              className={cn(
                'px-4 py-1.5 text-xs font-medium tracking-wide uppercase transition-all duration-200',
                activeFilter === f.key
                  ? 'bg-[#C8A97E] text-[#0D0D0D]'
                  : 'border border-white/15 text-white/40 hover:text-white hover:border-white/30'
              )}
            >
              {isRtl ? f.labelAr : f.labelEn}
            </button>
          ))}
        </div>

        {/* Photo grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2 lg:gap-3">
          {filtered.map((creator, i) => (
            <div
              key={creator.handle}
              className={cn(
                'relative overflow-hidden group cursor-pointer transition-all duration-700 ease-out',
                i === 0 && filtered.length === CREATORS.length ? 'aspect-[3/4] md:row-span-2 md:aspect-auto' : 'aspect-[3/4]',
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              )}
              style={{ transitionDelay: isVisible ? `${i * 60}ms` : '0ms' }}
            >
              <Image
                src={creator.img}
                alt={creator.nameEn}
                fill
                className="object-cover object-top group-hover:scale-[1.04] transition-transform duration-700 ease-out"
                sizes="(max-width: 768px) 50vw, 33vw"
              />

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D]/80 via-[#0D0D0D]/10 to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Creator info */}
              <div className="absolute bottom-0 start-0 end-0 p-4 translate-y-2 group-hover:translate-y-0 transition-transform duration-400 ease-out">
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <p className="text-white font-semibold text-sm leading-tight">
                    {isRtl ? creator.nameAr : creator.nameEn}
                  </p>
                  <span className="text-[#C8A97E] text-[10px] font-medium bg-[#C8A97E]/12 px-2 py-0.5 shrink-0">
                    {isRtl ? creator.nicheAr : creator.nicheEn}
                  </span>
                </div>
                <p className="text-white/45 text-[11px] mb-2">{creator.handle}</p>
                <div className="flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-400 delay-75">
                  <div className="h-px w-4 bg-[#C8A97E]" />
                  <span className="text-[#C8A97E] text-xs font-bold">{creator.earnings}</span>
                  <span className="text-white/30 text-[10px]">/ {isRtl ? 'شهر' : 'mo'}</span>
                </div>
              </div>

              {/* Gold corner accent */}
              <div className="absolute top-0 start-0 w-6 h-[2px] bg-[#C8A97E] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute top-0 start-0 h-6 w-[2px] bg-[#C8A97E] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
