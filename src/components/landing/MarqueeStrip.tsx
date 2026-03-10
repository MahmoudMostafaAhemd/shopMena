'use client'

import { useLocale } from 'next-intl'

const WORDS = ['NAMSHI', 'NOON', 'OUNASS', 'FARFETCH', 'ZARA', 'H&M', 'STYLI', '6TH STREET', 'CENTREPOINT', 'SHEIN', 'LEVEL SHOES', 'SEPHORA']

export function MarqueeStrip() {
  const locale = useLocale()
  const isRtl = locale === 'ar'

  return (
    <div className="bg-[#0D0D0D] py-3.5 overflow-hidden border-y border-white/5 select-none">
      <div className={`flex whitespace-nowrap ${isRtl ? 'animate-marquee-rtl' : 'animate-marquee'}`}>
        {[0, 1].map((copy) => (
          <div key={copy} className="flex items-center shrink-0">
            {WORDS.map((word, j) => (
              <span key={j} className="flex items-center">
                <span className="text-white/25 text-[10px] font-medium tracking-[0.35em] uppercase px-5">
                  {word}
                </span>
                <span className="text-[#C8A97E]/50 text-[8px]">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
