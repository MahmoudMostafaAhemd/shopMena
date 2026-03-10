'use client'

import { useTranslations, useLocale } from 'next-intl'
import { Link, usePathname } from '@/lib/i18n/navigation'
import { cn } from '@/lib/utils'
import {
  LayoutDashboard,
  Store,
  Link2,
  Compass,
  BarChart3,
  DollarSign,
  Settings,
  ShoppingBag,
  LogOut,
} from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from '@/lib/i18n/navigation'
import { Button } from '@/components/ui/button'

const CREATOR_NAV = [
  { href: '/dashboard', label: 'nav.dashboard', icon: LayoutDashboard, exact: true },
  { href: '/dashboard/storefront', label: 'nav.storefront', icon: Store },
  { href: '/dashboard/links', label: 'nav.links', icon: Link2 },
  { href: '/dashboard/opportunities', label: 'nav.opportunities', icon: Compass },
  { href: '/dashboard/analytics', label: 'nav.analytics', icon: BarChart3 },
  { href: '/dashboard/earnings', label: 'nav.earnings', icon: DollarSign },
  { href: '/dashboard/settings', label: 'nav.settings', icon: Settings },
]

export function DashboardSidebar() {
  const t = useTranslations('nav')
  const locale = useLocale()
  const pathname = usePathname()
  const router = useRouter()
  const supabase = createClient()

  async function handleLogout() {
    await supabase.auth.signOut()
    router.push('/')
  }

  return (
    <aside className="w-60 flex-shrink-0 h-screen sticky top-0 bg-[#FAF9F6] border-e border-[#0D0D0D]/8 flex flex-col">
      {/* Logo */}
      <div className="p-5 border-b border-[#0D0D0D]/8">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#0D0D0D] flex items-center justify-center">
            <ShoppingBag className="h-4 w-4 text-white" />
          </div>
          <span className="font-bold text-[#0D0D0D]">
            {locale === 'ar' ? 'شوب مينا' : 'ShopMena'}
          </span>
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex-1 py-4 px-3 space-y-0.5 overflow-y-auto">
        {CREATOR_NAV.map((item) => {
          const isActive = item.exact
            ? pathname === item.href
            : pathname.startsWith(item.href)

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200',
                isActive
                  ? 'bg-[#0D0D0D] text-white shadow-sm'
                  : 'text-[#0D0D0D]/65 hover:text-[#0D0D0D] hover:bg-[#0D0D0D]/6'
              )}
            >
              <item.icon className={cn('h-4 w-4', isActive ? 'text-white' : 'text-[#0D0D0D]/45')} />
              {t(item.label.replace('nav.', '') as Parameters<typeof t>[0])}
            </Link>
          )
        })}
      </nav>

      {/* Logout */}
      <div className="p-3 border-t border-[#0D0D0D]/8">
        <Button
          variant="ghost"
          onClick={handleLogout}
          className="w-full justify-start gap-3 text-sm text-[#0D0D0D]/55 hover:text-red-600 hover:bg-red-50"
        >
          <LogOut className="h-4 w-4" />
          {t('logout')}
        </Button>
      </div>
    </aside>
  )
}
