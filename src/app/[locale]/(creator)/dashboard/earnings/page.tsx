import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { Link } from '@/lib/i18n/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { DollarSign, Clock, CheckCircle2, ArrowUpRight } from 'lucide-react'
import { CurrencyDisplay } from '@/components/shared/CurrencyDisplay'

export default async function EarningsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/ar/login')

  const { data: creatorProfile } = await supabase
    .from('creator_profiles')
    .select('id')
    .eq('user_id', user.id)
    .single()

  if (!creatorProfile) redirect('/ar/dashboard')

  const [{ data: earningsSummary }, { data: payoutRequests }, { data: conversions }] = await Promise.all([
    supabase.rpc('get_creator_earnings_summary', { p_creator_id: creatorProfile.id }),
    supabase.from('payout_requests').select('*').eq('creator_id', creatorProfile.id).order('created_at', { ascending: false }),
    supabase.from('conversions').select('*').eq('creator_id', creatorProfile.id).order('created_at', { ascending: false }).limit(10),
  ])

  const summary = earningsSummary?.[0] ?? { total_earned: 0, pending: 0, confirmed: 0 }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#0D0D0D]">الأرباح</h1>
          <p className="text-[#0D0D0D]/50 text-sm mt-1">إدارة وسحب أرباحك</p>
        </div>
        <Link href="/dashboard/earnings/withdraw">
          <Button className="bg-[#0D0D0D] text-white hover:bg-[#C8A97E] hover:text-[#0D0D0D] transition-all">
            <ArrowUpRight className="h-4 w-4 me-1.5" />
            سحب الأرباح
          </Button>
        </Link>
      </div>

      {/* Summary cards */}
      <div className="grid sm:grid-cols-3 gap-4">
        {[
          { label: 'إجمالي الأرباح', amount: Number(summary.total_earned), icon: DollarSign, color: 'bg-[#C8A97E]/15 text-[#C8A97E]' },
          { label: 'معلق', amount: Number(summary.pending), icon: Clock, color: 'bg-amber-50 text-amber-600' },
          { label: 'مؤكد', amount: Number(summary.confirmed), icon: CheckCircle2, color: 'bg-green-50 text-green-600' },
        ].map(({ label, amount, icon: Icon, color }) => (
          <div key={label} className="bg-white rounded-2xl border border-[#0D0D0D]/8 p-5">
            <div className="flex items-start justify-between mb-3">
              <p className="text-sm text-[#0D0D0D]/55">{label}</p>
              <div className={`w-8 h-8 rounded-lg ${color} flex items-center justify-center`}>
                <Icon className="h-4 w-4" />
              </div>
            </div>
            <CurrencyDisplay amount={amount} currency="USD" className="text-2xl font-bold text-[#0D0D0D]" />
          </div>
        ))}
      </div>

      {/* Payout history */}
      {payoutRequests && payoutRequests.length > 0 && (
        <Card className="border-[#0D0D0D]/8 shadow-none">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold text-[#0D0D0D]">طلبات السحب</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-[#0D0D0D]/5">
              {payoutRequests.map((req) => (
                <div key={req.id} className="flex items-center justify-between px-5 py-3">
                  <div>
                    <p className="text-sm font-medium text-[#0D0D0D]">
                      {req.method === 'fawry' ? 'فوري' : req.method === 'stc_pay' ? 'STC Pay' : req.method === 'payoneer' ? 'بايونير' : 'تحويل بنكي'}
                    </p>
                    <p className="text-xs text-[#0D0D0D]/45 mt-0.5">
                      {new Date(req.created_at).toLocaleDateString('ar-SA')}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <CurrencyDisplay amount={req.amount} currency={req.currency} className="text-sm font-semibold text-[#0D0D0D]" />
                    <Badge className={
                      req.status === 'processed'
                        ? 'bg-green-50 text-green-700 border-green-200 border text-xs'
                        : 'bg-amber-50 text-amber-700 border-amber-200 border text-xs'
                    }>
                      {req.status === 'processed' ? 'مكتمل' : 'جاري'}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Recent conversions */}
      <Card className="border-[#0D0D0D]/8 shadow-none">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-semibold text-[#0D0D0D]">آخر التحويلات</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {!conversions?.length ? (
            <p className="py-10 text-center text-sm text-[#0D0D0D]/40">لا توجد تحويلات حتى الآن</p>
          ) : (
            <div className="divide-y divide-[#0D0D0D]/5">
              {conversions.map((conv) => (
                <div key={conv.id} className="flex items-center justify-between px-5 py-3">
                  <div>
                    <p className="text-xs text-[#0D0D0D]/45">{new Date(conv.created_at).toLocaleDateString('ar-SA')}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <CurrencyDisplay amount={conv.commission ?? 0} currency={conv.currency} className="text-sm font-semibold text-[#C8A97E]" />
                    <Badge className={
                      conv.status === 'confirmed' ? 'bg-green-50 text-green-700 border-green-200 border text-xs' :
                      conv.status === 'rejected' ? 'bg-red-50 text-red-700 border-red-200 border text-xs' :
                      'bg-amber-50 text-amber-700 border-amber-200 border text-xs'
                    }>
                      {conv.status === 'confirmed' ? 'مؤكد' : conv.status === 'rejected' ? 'مرفوض' : 'معلق'}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
