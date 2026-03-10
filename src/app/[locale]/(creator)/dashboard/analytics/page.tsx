import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ClicksChart } from '@/components/analytics/ClicksChart'
import { ConversionsTable } from '@/components/analytics/ConversionsTable'
import { MousePointerClick, TrendingUp, ShoppingCart, Percent } from 'lucide-react'

export default async function AnalyticsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/ar/login')

  const { data: creatorProfile } = await supabase
    .from('creator_profiles')
    .select('id')
    .eq('user_id', user.id)
    .single()

  if (!creatorProfile) redirect('/ar/dashboard')

  const [{ data: earnings }, { data: clicksData }, { data: conversions }] = await Promise.all([
    supabase.rpc('get_creator_earnings_summary', { p_creator_id: creatorProfile.id }),
    supabase.rpc('get_clicks_by_day', { p_creator_id: creatorProfile.id, p_days: 30 }),
    supabase
      .from('conversions')
      .select('*')
      .eq('creator_id', creatorProfile.id)
      .order('created_at', { ascending: false })
      .limit(20),
  ])

  const summary = earnings?.[0] ?? {
    total_clicks: 0,
    total_conversions: 0,
    total_earned: 0,
    confirmed: 0,
  }

  const conversionRate = Number(summary.total_clicks) > 0
    ? ((Number(summary.total_conversions) / Number(summary.total_clicks)) * 100).toFixed(1)
    : '0.0'

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#0D0D0D]">التحليلات</h1>
        <p className="text-[#0D0D0D]/50 text-sm mt-1">تتبع أداء روابطك ومبيعاتك</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'إجمالي النقرات', value: Number(summary.total_clicks).toLocaleString('ar-SA'), icon: MousePointerClick, color: 'bg-blue-50 text-blue-600' },
          { label: 'التحويلات', value: summary.total_conversions.toString(), icon: ShoppingCart, color: 'bg-green-50 text-green-600' },
          { label: 'معدل التحويل', value: `${conversionRate}%`, icon: Percent, color: 'bg-purple-50 text-purple-600' },
          { label: 'الأرباح المؤكدة', value: `$${Number(summary.confirmed).toFixed(2)}`, icon: TrendingUp, color: 'bg-amber-50 text-amber-600' },
        ].map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="bg-white rounded-2xl border border-[#0D0D0D]/8 p-5">
            <div className="flex items-start justify-between mb-3">
              <p className="text-sm text-[#0D0D0D]/55">{label}</p>
              <div className={`w-8 h-8 rounded-lg ${color} flex items-center justify-center`}>
                <Icon className="h-4 w-4" />
              </div>
            </div>
            <p className="text-2xl font-bold text-[#0D0D0D]">{value}</p>
          </div>
        ))}
      </div>

      {/* Clicks chart */}
      <Card className="border-[#0D0D0D]/8 shadow-none">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-semibold text-[#0D0D0D]">النقرات اليومية (آخر 30 يوم)</CardTitle>
        </CardHeader>
        <CardContent>
          <ClicksChart data={(clicksData ?? []).map((d: { day: string; clicks: number }) => ({ day: d.day, clicks: Number(d.clicks) }))} />
        </CardContent>
      </Card>

      {/* Conversions table */}
      <Card className="border-[#0D0D0D]/8 shadow-none">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-semibold text-[#0D0D0D]">التحويلات الأخيرة</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <ConversionsTable conversions={conversions ?? []} />
        </CardContent>
      </Card>
    </div>
  )
}
