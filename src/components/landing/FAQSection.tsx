'use client'

import { useState } from 'react'
import { useTranslations, useLocale } from 'next-intl'
import { Plus, Minus } from 'lucide-react'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { cn } from '@/lib/utils'

type Tab = 'creators' | 'brands'

const CREATOR_KEYS = ['1', '2', '3', '4', '5'] as const
const BRAND_KEYS = ['1', '2', '3', '4'] as const

function AccordionItem({
  question,
  answer,
  isOpen,
  onToggle,
  index,
  isVisible,
}: {
  question: string
  answer: string
  isOpen: boolean
  onToggle: () => void
  index: number
  isVisible: boolean
}) {
  return (
    <div
      className={cn(
        'border-b border-white/8 transition-all duration-700 ease-out',
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      )}
      style={{ transitionDelay: isVisible ? `${index * 80}ms` : '0ms' }}
    >
      <button
        onClick={onToggle}
        className="w-full flex items-start justify-between gap-6 py-5 text-start group"
      >
        <span
          className={cn(
            'text-sm lg:text-base font-medium leading-snug transition-colors duration-200',
            isOpen ? 'text-white' : 'text-white/60 group-hover:text-white/85'
          )}
        >
          {question}
        </span>
        <div
          className={cn(
            'shrink-0 w-6 h-6 flex items-center justify-center border transition-all duration-200 mt-0.5',
            isOpen
              ? 'border-[#C8A97E] text-[#C8A97E]'
              : 'border-white/20 text-white/30 group-hover:border-white/40 group-hover:text-white/50'
          )}
        >
          {isOpen ? <Minus className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
        </div>
      </button>

      {isOpen && (
        <div className="animate-accordion-open pb-5">
          <p className="text-white/45 text-sm leading-relaxed max-w-2xl">{answer}</p>
        </div>
      )}
    </div>
  )
}

export function FAQSection() {
  const t = useTranslations('landing.faq')
  const locale = useLocale()
  const isRtl = locale === 'ar'
  const { ref, isVisible } = useScrollReveal()
  const [activeTab, setActiveTab] = useState<Tab>('creators')
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const toggle = (i: number) => setOpenIndex(prev => prev === i ? null : i)

  const tabs: { key: Tab; labelKey: 'creators' | 'brands' }[] = [
    { key: 'creators', labelKey: 'creators' },
    { key: 'brands',   labelKey: 'brands' },
  ]

  const creatorItems = CREATOR_KEYS.map(k => ({
    q: t(`creators.${k}.q` as 'badge'),
    a: t(`creators.${k}.a` as 'badge'),
  }))

  const brandItems = BRAND_KEYS.map(k => ({
    q: t(`brands.${k}.q` as 'badge'),
    a: t(`brands.${k}.a` as 'badge'),
  }))

  const items = activeTab === 'creators' ? creatorItems : brandItems

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      id="faq"
      className="bg-[#0D0D0D] py-24 lg:py-36"
    >
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-[38%_1fr] gap-12 lg:gap-20">

          {/* Left: header */}
          <div
            className={cn(
              'transition-all duration-700 ease-out',
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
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
                'text-white text-[clamp(2.4rem,4vw,4.6rem)] font-bold leading-[1.03] mb-6',
                !isRtl && 'font-display italic font-light'
              )}
            >
              {t('title')}
            </h2>
            <p className="text-white/30 text-sm leading-relaxed">
              {isRtl
                ? 'لم تجد إجابتك؟ تواصل مع فريق الدعم.'
                : "Can't find your answer? Reach out to our support team."}
            </p>

            {/* Tab switcher */}
            <div className="flex gap-2 mt-10">
              {tabs.map(tab => (
                <button
                  key={tab.key}
                  onClick={() => { setActiveTab(tab.key); setOpenIndex(0) }}
                  className={cn(
                    'px-5 py-2 text-xs font-semibold tracking-wide uppercase transition-all duration-200',
                    activeTab === tab.key
                      ? 'bg-[#C8A97E] text-[#0D0D0D]'
                      : 'border border-white/15 text-white/40 hover:text-white hover:border-white/30'
                  )}
                >
                  {t(`${tab.labelKey}.tab` as 'badge')}
                </button>
              ))}
            </div>
          </div>

          {/* Right: accordion */}
          <div
            className={cn(
              'transition-all duration-700 ease-out',
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            )}
            style={{ transitionDelay: '150ms' }}
          >
            <div className="border-t border-white/8">
              {items.map((item, i) => (
                <AccordionItem
                  key={`${activeTab}-${i}`}
                  question={item.q}
                  answer={item.a}
                  isOpen={openIndex === i}
                  onToggle={() => toggle(i)}
                  index={i}
                  isVisible={isVisible}
                />
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
