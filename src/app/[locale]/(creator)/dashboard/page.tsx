import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { EarningsCard } from '@/components/analytics/EarningsCard'
import { ClicksChart } from '@/components/analytics/ClicksChart'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { DollarSign, MousePointerClick, TrendingUp, ShoppingCart } from 'lucide-react'

export default async function DashboardPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect(`/${locale}/login`)

  // Get creator profile
  const { data: creatorProfile } = await supabase
    .from('creator_profiles')
    .select('id, handle')
    .eq('user_id', user.id)
    .single()

  if (!creatorProfile) redirect(`/${locale}/dashboard/settings`)

  // Get earnings summary
  const { data: earnings } = await supabase.rpc('get_creator_earnings_summary', {
    p_creator_id: creatorProfile.id,
  })

  const summary = earnings?.[0] ?? {
    total_earned: 0,
    pending: 0,
    confirmed: 0,
    total_clicks: 0,
    total_conversions: 0,
  }

  // Get clicks by day (last 30 days)
  const { data: clicksData } = await supabase.rpc('get_clicks_by_day', {
    p_creator_id: creatorProfile.id,
    p_days: 30,
  })

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-[#0D0D0D]">لوحة التحكم</h1>
        <p className="text-[#0D0D0D]/50 mt-1 text-sm">مرحباً بعودتك! إليك ملخص أدائك</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <EarningsCard
          title="إجمالي الأرباح"
          amount={Number(summary.total_earned)}
          currency="USD"
          icon={DollarSign}
        />
        <EarningsCard
          title="أرباح معلقة"
          amount={Number(summary.pending)}
          currency="USD"
          icon={TrendingUp}
        />
        <div className="bg-white rounded-2xl border border-[#0D0D0D]/8 p-5">
          <div className="flex items-start justify-between mb-3">
            <p className="text-sm font-medium text-[#0D0D0D]/55">إجمالي النقرات</p>
            <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
              <MousePointerClick className="h-4 w-4 text-blue-600" />
            </div>
          </div>
          <p className="text-2xl font-bold text-[#0D0D0D]">
            {Number(summary.total_clicks).toLocaleString('ar-SA')}
          </p>
        </div>
        <div className="bg-white rounded-2xl border border-[#0D0D0D]/8 p-5">
          <div className="flex items-start justify-between mb-3">
            <p className="text-sm font-medium text-[#0D0D0D]/55">التحويلات</p>
            <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center">
              <ShoppingCart className="h-4 w-4 text-green-600" />
            </div>
          </div>
          <p className="text-2xl font-bold text-[#0D0D0D]">
            {Number(summary.total_conversions).toLocaleString('ar-SA')}
          </p>
        </div>
      </div>

      {/* Clicks chart */}
      <Card className="border-[#0D0D0D]/8 shadow-none">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-semibold text-[#0D0D0D]">النقرات خلال آخر 30 يوم</CardTitle>
        </CardHeader>
        <CardContent>
          <ClicksChart data={(clicksData ?? []).map((d: { day: string; clicks: number }) => ({ day: d.day, clicks: Number(d.clicks) }))} />
        </CardContent>
      </Card>

      {/* Quick actions */}
      <div className="grid sm:grid-cols-2 gap-4">
        <a href="/dashboard/links/create" className="group bg-[#0D0D0D] rounded-2xl p-5 text-white hover:bg-[#C8A97E] hover:text-[#0D0D0D] transition-all duration-300">
          <div className="text-sm font-semibold mb-1">إنشاء رابط عمولة</div>
          <div className="text-white/60 group-hover:text-[#0D0D0D]/60 text-xs">أضف منتجاً جديداً لواجهتك</div>
        </a>
        <a href="/dashboard/opportunities" className="group bg-white rounded-2xl border border-[#0D0D0D]/8 p-5 hover:border-[#C8A97E]/40 hover:shadow-md transition-all duration-300">
          <div className="text-sm font-semibold text-[#0D0D0D] mb-1">استكشف الفرص</div>
          <div className="text-[#0D0D0D]/40 text-xs">انضم لبرامج العلامات التجارية</div>
        </a>
      </div>
    </div>
  )
}
