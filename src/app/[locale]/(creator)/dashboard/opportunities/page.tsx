import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { EmptyState } from '@/components/shared/EmptyState'
import { Compass, Percent } from 'lucide-react'
import { ApplyButton } from './ApplyButton'

export default async function OpportunitiesPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/ar/login')

  const { data: creatorProfile } = await supabase
    .from('creator_profiles')
    .select('id')
    .eq('user_id', user.id)
    .single()

  if (!creatorProfile) redirect('/ar/dashboard')

  // Get active programs
  const { data: programs } = await supabase
    .from('affiliate_programs')
    .select('*, brand_profiles(brand_name, brand_name_ar, logo_url, category)')
    .eq('status', 'active')
    .order('created_at', { ascending: false })

  // Get creator's applications
  const { data: applications } = await supabase
    .from('program_applications')
    .select('program_id, status')
    .eq('creator_id', creatorProfile.id)

  const appliedMap = new Map(applications?.map((a) => [a.program_id, a.status]) ?? [])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#0D0D0D]">فرص العلامات التجارية</h1>
        <p className="text-[#0D0D0D]/50 text-sm mt-1">اكتشف برامج العمولة وانضم إليها</p>
      </div>

      {!programs?.length ? (
        <EmptyState
          icon={Compass}
          title="لا توجد فرص متاحة"
          description="تحقق مرة أخرى قريباً — يتم إضافة برامج جديدة باستمرار"
        />
      ) : (
        <div className="grid gap-4">
          {programs.map((program) => {
            const brand = program.brand_profiles as { brand_name: string; brand_name_ar: string | null; logo_url: string | null; category: string | null }
            const applicationStatus = appliedMap.get(program.id)

            return (
              <div key={program.id} className="bg-white rounded-2xl border border-[#0D0D0D]/8 p-5 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4 flex-1">
                    {/* Brand logo */}
                    <div className="w-12 h-12 rounded-xl bg-[#0D0D0D]/5 flex items-center justify-center flex-shrink-0 text-lg font-bold text-[#0D0D0D]/40">
                      {brand?.brand_name?.charAt(0) ?? 'B'}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <h3 className="font-semibold text-[#0D0D0D]">{program.name}</h3>
                        {brand?.category && (
                          <Badge variant="secondary" className="text-xs bg-[#0D0D0D]/6 border-0">
                            {brand.category}
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-[#0D0D0D]/55 mb-1">{brand?.brand_name}</p>
                      {program.description && (
                        <p className="text-sm text-[#0D0D0D]/45 line-clamp-2">{program.description}</p>
                      )}
                      <div className="flex items-center gap-4 mt-3 text-xs text-[#0D0D0D]/50">
                        <div className="flex items-center gap-1">
                          <Percent className="h-3 w-3 text-[#C8A97E]" />
                          <span className="font-semibold text-[#C8A97E]">{program.commission_rate}%</span>
                          <span>عمولة</span>
                        </div>
                        <span>{program.cookie_days} يوم صلاحية</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex-shrink-0">
                    {applicationStatus === 'approved' ? (
                      <Badge className="bg-green-50 text-green-700 border-green-200 border">تمت الموافقة</Badge>
                    ) : applicationStatus === 'pending' ? (
                      <Badge className="bg-amber-50 text-amber-700 border-amber-200 border">تم التقديم</Badge>
                    ) : applicationStatus === 'rejected' ? (
                      <Badge className="bg-red-50 text-red-700 border-red-200 border">مرفوض</Badge>
                    ) : (
                      <ApplyButton programId={program.id} creatorId={creatorProfile.id} />
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
