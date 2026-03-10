import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { Link } from '@/lib/i18n/navigation'
import { Button } from '@/components/ui/button'
import { Target, Users, MousePointerClick, ShoppingCart, Plus } from 'lucide-react'

export default async function BrandDashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/ar/login')

  const { data: brandProfile } = await supabase
    .from('brand_profiles')
    .select('id, brand_name')
    .eq('user_id', user.id)
    .single()

  if (!brandProfile) redirect('/ar/login')

  const [{ data: programs }, { data: applications }] = await Promise.all([
    supabase.from('affiliate_programs').select('id, name, commission_rate, approved_creators').eq('brand_id', brandProfile.id),
    supabase.from('program_applications').select('id, status').in('program_id',
      (await supabase.from('affiliate_programs').select('id').eq('brand_id', brandProfile.id)).data?.map(p => p.id) ?? []
    ),
  ])

  const totalCreators = programs?.reduce((acc, p) => acc + (p.approved_creators?.length ?? 0), 0) ?? 0
  const pendingApps = applications?.filter(a => a.status === 'pending').length ?? 0

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#0D0D0D]">لوحة التحكم</h1>
          <p className="text-[#0D0D0D]/50 text-sm mt-1">{brandProfile.brand_name}</p>
        </div>
        <Link href="/brand/programs/create">
          <Button className="bg-[#0D0D0D] text-white hover:bg-[#C8A97E] hover:text-[#0D0D0D] transition-all">
            <Plus className="h-4 w-4 me-1.5" />
            إنشاء برنامج
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'البرامج النشطة', value: programs?.length ?? 0, icon: Target, color: 'bg-blue-50 text-blue-600' },
          { label: 'المبدعون', value: totalCreators, icon: Users, color: 'bg-purple-50 text-purple-600' },
          { label: 'الطلبات المعلقة', value: pendingApps, icon: MousePointerClick, color: 'bg-amber-50 text-amber-600' },
          { label: 'التحويلات', value: 0, icon: ShoppingCart, color: 'bg-green-50 text-green-600' },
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

      {/* Programs list */}
      {programs && programs.length > 0 && (
        <div className="space-y-3">
          <h2 className="font-semibold text-[#0D0D0D]">برامجك</h2>
          {programs.map((program) => (
            <Link key={program.id} href={`/brand/programs/${program.id}`} className="block">
              <div className="bg-white rounded-2xl border border-[#0D0D0D]/8 p-4 hover:shadow-md transition-shadow flex items-center justify-between">
                <div>
                  <p className="font-medium text-[#0D0D0D]">{program.name}</p>
                  <p className="text-sm text-[#0D0D0D]/45 mt-0.5">
                    {program.commission_rate}% عمولة · {program.approved_creators?.length ?? 0} مبدع
                  </p>
                </div>
                <div className="text-[#C8A97E] font-bold text-lg">{program.commission_rate}%</div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
