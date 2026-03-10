import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { CopyButton } from '@/components/shared/CopyButton'
import { Button } from '@/components/ui/button'
import { SectionTabs } from '@/components/storefront/SectionTabs'
import { ExternalLink, Pencil } from 'lucide-react'
import { Link } from '@/lib/i18n/navigation'
import type { SectionType, PostType } from '@/lib/supabase/types'

export default async function StorefrontPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/ar/login')

  const { data: creatorProfile } = await supabase
    .from('creator_profiles')
    .select('id, handle, bio, bio_ar, profiles(full_name, full_name_ar, avatar_url)')
    .eq('user_id', user.id)
    .single()

  if (!creatorProfile) redirect('/ar/dashboard')

  const profile = creatorProfile.profiles as unknown as {
    full_name: string | null
    full_name_ar: string | null
    avatar_url: string | null
  } | null

  const displayName = profile?.full_name_ar ?? profile?.full_name ?? `@${creatorProfile.handle}`
  const bio = creatorProfile.bio_ar ?? creatorProfile.bio

  const { data: rawSections } = await supabase
    .from('storefront_sections')
    .select('id, name, type, display_order')
    .eq('creator_id', creatorProfile.id)
    .order('display_order', { ascending: true })

  const sections = await Promise.all(
    (rawSections ?? []).map(async (section) => {
      if (section.type === 'shelves') {
        const { data: shelves } = await supabase
          .from('shelves')
          .select('id, name, display_order')
          .eq('section_id', section.id)
          .order('display_order', { ascending: true })

        const shelvesWithData = await Promise.all(
          (shelves ?? []).map(async (shelf) => {
            const [{ data: items, count }] = await Promise.all([
              supabase
                .from('shelf_items')
                .select('affiliate_links(image_url)', { count: 'exact' })
                .eq('shelf_id', shelf.id)
                .order('display_order', { ascending: true })
                .limit(4),
            ])
            return {
              id: shelf.id,
              name: shelf.name,
              display_order: shelf.display_order,
              item_count: count ?? 0,
              preview_images: (items ?? [])
                .map((i) => (i.affiliate_links as unknown as { image_url: string | null } | null)?.image_url)
                .filter((url): url is string => !!url),
            }
          })
        )

        return { ...section, type: section.type as SectionType, shelves: shelvesWithData }
      } else {
        const { data: posts } = await supabase
          .from('posts')
          .select('id, type, image_url, display_order, post_products(count)')
          .eq('section_id', section.id)
          .order('display_order', { ascending: true })

        return {
          ...section,
          type: section.type as SectionType,
          posts: (posts ?? []).map((p) => ({
            id: p.id,
            type: p.type as PostType,
            image_url: p.image_url,
            display_order: p.display_order,
            product_count: parseInt(String((p.post_products as unknown as { count: string }[])?.[0]?.count ?? '0')),
          })),
        }
      }
    })
  )

  const publicUrl = `${process.env.NEXT_PUBLIC_APP_URL ?? 'https://shopmena.com'}/@${creatorProfile.handle}`

  return (
    <div className="space-y-8">
      {/* Top toolbar */}
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold text-[#0D0D0D]">واجهتي</h1>
        <div className="flex items-center gap-2">
          <CopyButton text={publicUrl} />
          <a href={publicUrl} target="_blank" rel="noopener noreferrer">
            <Button variant="outline" size="sm" className="gap-1.5 text-xs h-8">
              <ExternalLink className="h-3 w-3" />
              عرض
            </Button>
          </a>
        </div>
      </div>

      {/* Creator profile header */}
      <div className="text-center space-y-4">
        {/* Avatar */}
        <div className="relative inline-block">
          <div className="w-24 h-24 rounded-full bg-[#0D0D0D]/8 border-2 border-[#0D0D0D]/10 flex items-center justify-center text-[#0D0D0D] font-bold text-3xl overflow-hidden mx-auto">
            {profile?.avatar_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={profile.avatar_url} alt="" className="w-full h-full object-cover" />
            ) : (
              displayName.charAt(0)
            )}
          </div>
        </div>

        {/* Name */}
        <div className="flex items-center justify-center gap-2">
          <h2 className="text-2xl font-bold text-[#0D0D0D] tracking-tight">{displayName}</h2>
          <Link href="/dashboard/settings">
            <Pencil className="h-4 w-4 text-[#0D0D0D]/30 hover:text-[#0D0D0D]/60 transition-colors" />
          </Link>
        </div>

        {/* Bio */}
        {bio && (
          <div className="border border-[#0D0D0D]/10 rounded-lg px-5 py-3 max-w-md mx-auto">
            <p className="text-sm text-[#0D0D0D]/65 leading-relaxed">{bio}</p>
          </div>
        )}
      </div>

      {/* Section Tabs */}
      <SectionTabs creatorId={creatorProfile.id} sections={sections} />
    </div>
  )
}
