'use client'

import { useState, useEffect, useRef } from 'react'
import { useTranslations, useLocale } from 'next-intl'
import { Link } from '@/lib/i18n/navigation'
import { Button } from '@/components/ui/button'
import { LocaleSwitcher } from '@/components/layout/LocaleSwitcher'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { Menu, ChevronDown, UserCircle2, BarChart3, Gift, Store, Users, TrendingUp } from 'lucide-react'
import { cn } from '@/lib/utils'

const CREATOR_LINKS = [
  { icon: Store,        hrefEn: '/signup/creator', labelEn: 'Start as Creator',   labelAr: 'ابدأ كمبدع' },
  { icon: Gift,         hrefEn: '/explore',        labelEn: 'Browse Brands',      labelAr: 'استكشف العلامات' },
  { icon: BarChart3,    hrefEn: '/#how-it-works',  labelEn: 'How It Works',       labelAr: 'كيف يعمل' },
]

const BRAND_LINKS = [
  { icon: Users,        hrefEn: '/signup/brand',   labelEn: 'Join as Brand',      labelAr: 'انضم كعلامة تجارية' },
  { icon: TrendingUp,   hrefEn: '/explore',        labelEn: 'Find Creators',      labelAr: 'اعثر على مبدعين' },
  { icon: UserCircle2,  hrefEn: '/#faq',           labelEn: 'Brand FAQ',          labelAr: 'أسئلة العلامات التجارية' },
]

function NavDropdown({
  label,
  items,
  isRtl,
}: {
  label: string
  items: { icon: React.ElementType; hrefEn: string; labelEn: string; labelAr: string }[]
  isRtl: boolean
}) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(v => !v)}
        className="relative flex items-center gap-1 px-4 py-2 text-sm font-medium text-[#0D0D0D]/55 hover:text-[#0D0D0D] transition-colors duration-200 group"
      >
        {label}
        <ChevronDown className={cn('w-3 h-3 transition-transform duration-200', open && 'rotate-180')} />
        <span className="absolute bottom-1 start-4 end-6 h-px bg-[#C8A97E] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-start" />
      </button>

      {open && (
        <div className="absolute top-full mt-1 start-0 w-52 bg-[#FAF9F6] border border-[#0D0D0D]/8 shadow-xl z-50 py-1.5">
          {items.map((item) => {
            const Icon = item.icon
            return (
              <Link
                key={item.hrefEn}
                href={item.hrefEn as '/'}
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 px-4 py-2.5 text-sm text-[#0D0D0D]/60 hover:text-[#0D0D0D] hover:bg-[#0D0D0D]/4 transition-colors group"
              >
                <Icon className="w-3.5 h-3.5 text-[#C8A97E] shrink-0" />
                <span>{isRtl ? item.labelAr : item.labelEn}</span>
              </Link>
            )
          })}
        </div>
      )}
    </div>
  )
}

export function Navbar() {
  const t = useTranslations('nav')
  const locale = useLocale()
  const isRtl = locale === 'ar'
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const simpleLinks = [
    { href: '/', label: t('home') },
    { href: '/explore', label: t('explore') },
  ]

  return (
    <header
      className={cn(
        'fixed top-0 inset-x-0 z-50 transition-all duration-500',
        scrolled
          ? 'bg-[#FAF9F6]/96 backdrop-blur-md border-b border-[#0D0D0D]/8 shadow-[0_1px_20px_rgba(0,0,0,0.06)]'
          : 'bg-transparent'
      )}
    >
      <nav className="mx-auto max-w-[1400px] px-6 lg:px-12">
        <div className="flex items-center justify-between h-16 lg:h-20">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group shrink-0">
            <div className="w-7 h-7 bg-[#0D0D0D] flex items-center justify-center text-[#FAF9F6] text-xs font-black group-hover:bg-[#C8A97E] group-hover:text-[#0D0D0D] transition-colors duration-300">
              S
            </div>
            <span className="font-bold text-[#0D0D0D] text-sm tracking-tight">
              {isRtl ? 'شوب مينا' : 'ShopMena'}
            </span>
          </Link>

          {/* Desktop center nav */}
          <div className="hidden md:flex items-center gap-0.5">
            {simpleLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href as '/'}
                className="relative px-4 py-2 text-sm font-medium text-[#0D0D0D]/55 hover:text-[#0D0D0D] transition-colors duration-200 group"
              >
                {link.label}
                <span className="absolute bottom-1 start-4 end-4 h-px bg-[#C8A97E] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-start" />
              </Link>
            ))}
            <NavDropdown
              label={isRtl ? 'للمبدعين' : 'For Creators'}
              items={CREATOR_LINKS}
              isRtl={isRtl}
            />
            <NavDropdown
              label={isRtl ? 'للعلامات' : 'For Brands'}
              items={BRAND_LINKS}
              isRtl={isRtl}
            />
          </div>

          {/* Desktop right actions */}
          <div className="hidden md:flex items-center gap-2 shrink-0">
            <LocaleSwitcher />
            <Link href="/login">
              <Button
                variant="ghost"
                size="sm"
                className="text-[#0D0D0D]/60 hover:text-[#0D0D0D] text-xs font-medium px-4"
              >
                {t('login')}
              </Button>
            </Link>
            <Link href="/signup">
              <Button
                size="sm"
                className="bg-[#0D0D0D] text-[#FAF9F6] hover:bg-[#C8A97E] hover:text-[#0D0D0D] text-xs font-semibold px-5 rounded-none h-8 transition-all duration-300"
              >
                {t('signup')}
              </Button>
            </Link>
          </div>

          {/* Mobile */}
          <div className="flex md:hidden items-center gap-2">
            <LocaleSwitcher />
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="text-[#0D0D0D] h-8 w-8">
                  <Menu className="w-4 h-4" />
                </Button>
              </SheetTrigger>
              <SheetContent side={isRtl ? 'left' : 'right'} className="bg-[#FAF9F6] w-64 flex flex-col">
                <SheetHeader className="pb-4 border-b border-[#0D0D0D]/10">
                  <SheetTitle asChild>
                    <Link href="/" className="flex items-center gap-2">
                      <div className="w-6 h-6 bg-[#0D0D0D] flex items-center justify-center text-white text-xs font-black">S</div>
                      <span className="font-bold text-[#0D0D0D] text-sm">{isRtl ? 'شوب مينا' : 'ShopMena'}</span>
                    </Link>
                  </SheetTitle>
                </SheetHeader>
                <nav className="flex flex-col gap-0.5 py-4 flex-1 overflow-y-auto">
                  {simpleLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href as '/'}
                      className="px-3 py-2.5 text-sm font-medium text-[#0D0D0D]/60 hover:text-[#0D0D0D] hover:bg-[#0D0D0D]/5 rounded transition-colors"
                    >
                      {link.label}
                    </Link>
                  ))}
                  <div className="px-3 pt-3 pb-1">
                    <p className="text-[10px] font-semibold tracking-widest text-[#C8A97E] uppercase mb-1">
                      {isRtl ? 'للمبدعين' : 'For Creators'}
                    </p>
                  </div>
                  {CREATOR_LINKS.map((item) => (
                    <Link key={item.hrefEn} href={item.hrefEn as '/'} className="px-3 py-2 text-sm text-[#0D0D0D]/55 hover:text-[#0D0D0D] hover:bg-[#0D0D0D]/5 rounded transition-colors flex items-center gap-2">
                      <item.icon className="w-3.5 h-3.5 text-[#C8A97E]" />
                      {isRtl ? item.labelAr : item.labelEn}
                    </Link>
                  ))}
                  <div className="px-3 pt-3 pb-1">
                    <p className="text-[10px] font-semibold tracking-widest text-[#C8A97E] uppercase mb-1">
                      {isRtl ? 'للعلامات' : 'For Brands'}
                    </p>
                  </div>
                  {BRAND_LINKS.map((item) => (
                    <Link key={item.hrefEn} href={item.hrefEn as '/'} className="px-3 py-2 text-sm text-[#0D0D0D]/55 hover:text-[#0D0D0D] hover:bg-[#0D0D0D]/5 rounded transition-colors flex items-center gap-2">
                      <item.icon className="w-3.5 h-3.5 text-[#C8A97E]" />
                      {isRtl ? item.labelAr : item.labelEn}
                    </Link>
                  ))}
                </nav>
                <div className="flex flex-col gap-2 pt-4 border-t border-[#0D0D0D]/10">
                  <Link href="/login">
                    <Button variant="outline" className="w-full rounded-none text-sm border-[#0D0D0D]/20">
                      {t('login')}
                    </Button>
                  </Link>
                  <Link href="/signup">
                    <Button className="w-full bg-[#0D0D0D] text-[#FAF9F6] hover:bg-[#C8A97E] hover:text-[#0D0D0D] rounded-none text-sm font-semibold">
                      {t('signup')}
                    </Button>
                  </Link>
                </div>
              </SheetContent>
            </Sheet>
          </div>

        </div>
      </nav>
    </header>
  )
}
