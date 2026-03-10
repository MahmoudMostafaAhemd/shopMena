import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { Badge } from '@/components/ui/badge'
import { EmptyState } from '@/components/shared/EmptyState'
import { Users } from 'lucide-react'
import { ApplicationActions } from './ApplicationActions'

export default async function ApplicationsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/ar/login')

  const { data: brandProfile } = await supabase
    .from('brand_profiles')
    .select('id')
    .eq('user_id', user.id)
    .single()

  if (!brandProfile) redirect('/ar/login')

  // Get all programs for this brand
  const { data: programIds } = await supabase
    .from('affiliate_programs')
    .select('id')
    .eq('brand_id', brandProfile.id)

  const ids = programIds?.map((p) => p.id) ?? []

  const { data: applications } = ids.length
    ? await supabase
        .from('program_applications')
        .select('*, affiliate_programs(name), creator_profiles(handle, bio, user_id)')
        .in('program_id', ids)
        .order('applied_at', { ascending: false })
    : { data: [] }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#0D0D0D]">طلبات المبدعين</h1>
        <p className="text-[#0D0D0D]/50 text-sm mt-1">{applications?.length ?? 0} طلب</p>
      </div>

      {!applications?.length ? (
        <EmptyState
          icon={Users}
          title="لا توجد طلبات حتى الآن"
          description="سيظهر هنا طلبات المبدعين للانضمام إلى برامجك"
        />
      ) : (
        <div className="grid gap-3">
          {applications.map((app) => {
            const program = app.affiliate_programs as { name: string } | null
            const creator = app.creator_profiles as { handle: string; bio: string | null } | null

            return (
              <div key={app.id} className="bg-white rounded-2xl border border-[#0D0D0D]/8 p-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#0D0D0D]/5 flex items-center justify-center font-bold text-[#0D0D0D]/50">
                      {creator?.handle?.charAt(0)?.toUpperCase() ?? 'C'}
                    </div>
                    <div>
                      <p className="font-medium text-[#0D0D0D]">@{creator?.handle}</p>
                      <p className="text-sm text-[#0D0D0D]/45 mt-0.5">{program?.name}</p>
                      {app.message && (
                        <p className="text-sm text-[#0D0D0D]/60 mt-1 italic">"{app.message}"</p>
                      )}
                      <p className="text-xs text-[#0D0D0D]/35 mt-1">
                        {new Date(app.applied_at).toLocaleDateString('ar-SA')}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 flex-shrink-0">
                    {app.status === 'pending' ? (
                      <ApplicationActions applicationId={app.id} programId={app.program_id} creatorId={app.creator_id} />
                    ) : (
                      <Badge className={
                        app.status === 'approved'
                          ? 'bg-green-50 text-green-700 border-green-200 border text-xs'
                          : 'bg-red-50 text-red-700 border-red-200 border text-xs'
                      }>
                        {app.status === 'approved' ? 'مقبول' : 'مرفوض'}
                      </Badge>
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
