import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { Link } from '@/lib/i18n/navigation'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { EmptyState } from '@/components/shared/EmptyState'
import { Target, Plus, Percent } from 'lucide-react'

export default async function ProgramsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/ar/login')

  const { data: brandProfile } = await supabase
    .from('brand_profiles')
    .select('id')
    .eq('user_id', user.id)
    .single()

  if (!brandProfile) redirect('/ar/login')

  const { data: programs } = await supabase
    .from('affiliate_programs')
    .select('*')
    .eq('brand_id', brandProfile.id)
    .order('created_at', { ascending: false })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#0D0D0D]">برامج العمولة</h1>
          <p className="text-[#0D0D0D]/50 text-sm mt-1">{programs?.length ?? 0} برنامج</p>
        </div>
        <Link href="/brand/programs/create">
          <Button className="bg-[#0D0D0D] text-white hover:bg-[#C8A97E] hover:text-[#0D0D0D] transition-all">
            <Plus className="h-4 w-4 me-1.5" />
            إنشاء برنامج
          </Button>
        </Link>
      </div>

      {!programs?.length ? (
        <EmptyState
          icon={Target}
          title="لا توجد برامج حتى الآن"
          description="أنشئ برنامج عمولة لبدء التعاون مع المبدعين"
          action={
            <Link href="/brand/programs/create">
              <Button className="bg-[#0D0D0D] text-white hover:bg-[#C8A97E] hover:text-[#0D0D0D] transition-all">
                إنشاء أول برنامج
              </Button>
            </Link>
          }
        />
      ) : (
        <div className="grid gap-4">
          {programs.map((program) => (
            <Link key={program.id} href={`/brand/programs/${program.id}`} className="block group">
              <div className="bg-white rounded-2xl border border-[#0D0D0D]/8 p-5 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-[#0D0D0D]">{program.name}</h3>
                      <Badge className={program.status === 'active' ? 'bg-green-50 text-green-700 border-green-200 border text-xs' : 'bg-gray-50 text-gray-600 border text-xs'}>
                        {program.status === 'active' ? 'نشط' : 'موقوف'}
                      </Badge>
                    </div>
                    {program.description && (
                      <p className="text-sm text-[#0D0D0D]/50 line-clamp-2 mt-1">{program.description}</p>
                    )}
                    <div className="flex items-center gap-4 mt-3 text-xs text-[#0D0D0D]/50">
                      <div className="flex items-center gap-1">
                        <Percent className="h-3 w-3 text-[#C8A97E]" />
                        <span className="font-semibold text-[#C8A97E]">{program.commission_rate}%</span>
                      </div>
                      <span>{program.cookie_days} يوم صلاحية</span>
                      <span>{program.approved_creators?.length ?? 0} مبدع منضم</span>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
