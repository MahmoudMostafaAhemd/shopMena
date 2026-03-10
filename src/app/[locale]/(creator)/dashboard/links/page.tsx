import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { LinkCard } from '@/components/links/LinkCard'
import { EmptyState } from '@/components/shared/EmptyState'
import { Link } from '@/lib/i18n/navigation'
import { Button } from '@/components/ui/button'
import { Link2, Plus } from 'lucide-react'

export default async function LinksPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/ar/login')

  const { data: creatorProfile } = await supabase
    .from('creator_profiles')
    .select('id')
    .eq('user_id', user.id)
    .single()

  if (!creatorProfile) redirect('/ar/dashboard')

  const { data: links } = await supabase
    .from('affiliate_links')
    .select('*')
    .eq('creator_id', creatorProfile.id)
    .order('created_at', { ascending: false })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#0D0D0D]">روابطي</h1>
          <p className="text-[#0D0D0D]/50 text-sm mt-1">{links?.length ?? 0} رابط</p>
        </div>
        <Link href="/dashboard/links/create">
          <Button className="bg-[#0D0D0D] text-white hover:bg-[#C8A97E] hover:text-[#0D0D0D] transition-all duration-300">
            <Plus className="h-4 w-4 me-1.5" />
            إنشاء رابط
          </Button>
        </Link>
      </div>

      {!links?.length ? (
        <EmptyState
          icon={Link2}
          title="لا توجد روابط حتى الآن"
          description="أنشئ أول رابط عمولة لك لتبدأ في كسب الأرباح"
          action={
            <Link href="/dashboard/links/create">
              <Button className="bg-[#0D0D0D] text-white hover:bg-[#C8A97E] hover:text-[#0D0D0D] transition-all">
                إنشاء أول رابط
              </Button>
            </Link>
          }
        />
      ) : (
        <div className="grid gap-3">
          {links.map((link) => (
            <LinkCard key={link.id} link={link} />
          ))}
        </div>
      )}
    </div>
  )
}
