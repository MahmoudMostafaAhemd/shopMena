import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { Link } from '@/lib/i18n/navigation'
import { ShoppingBag, LayoutDashboard, Target, Users, BarChart3, LogOut } from 'lucide-react'

export default async function BrandLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/ar/login')

  const NAV_ITEMS = [
    { href: '/brand/dashboard', label: 'لوحة التحكم', icon: LayoutDashboard },
    { href: '/brand/programs', label: 'البرامج', icon: Target },
    { href: '/brand/applications', label: 'الطلبات', icon: Users },
    { href: '/brand/analytics', label: 'التحليلات', icon: BarChart3 },
  ]

  return (
    <div className="flex min-h-screen bg-[#FAF9F6]">
      <aside className="w-60 flex-shrink-0 h-screen sticky top-0 bg-[#FAF9F6] border-e border-[#0D0D0D]/8 flex flex-col">
        <div className="p-5 border-b border-[#0D0D0D]/8">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#0D0D0D] flex items-center justify-center">
              <ShoppingBag className="h-4 w-4 text-white" />
            </div>
            <span className="font-bold text-[#0D0D0D]">شوب مينا</span>
          </Link>
          <div className="mt-2 text-xs text-[#0D0D0D]/40 px-0.5">لوحة العلامة التجارية</div>
        </div>
        <nav className="flex-1 py-4 px-3 space-y-0.5">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-[#0D0D0D]/65 hover:text-[#0D0D0D] hover:bg-[#0D0D0D]/6 transition-all"
            >
              <item.icon className="h-4 w-4 text-[#0D0D0D]/45" />
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="p-3 border-t border-[#0D0D0D]/8">
          <form action="/api/auth/logout" method="POST">
            <button className="w-full flex items-center gap-3 px-3 py-2 text-sm text-[#0D0D0D]/55 hover:text-red-600 rounded-xl hover:bg-red-50 transition-all">
              <LogOut className="h-4 w-4" />
              تسجيل الخروج
            </button>
          </form>
        </div>
      </aside>
      <main className="flex-1 overflow-auto">
        <div className="max-w-5xl mx-auto p-6 lg:p-8">
          {children}
        </div>
      </main>
    </div>
  )
}
