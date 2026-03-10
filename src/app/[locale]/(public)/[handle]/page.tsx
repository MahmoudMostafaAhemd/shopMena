import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import { Navbar } from '@/components/layout/Navbar'
import { Badge } from '@/components/ui/badge'
import { PublicSectionTabs } from '@/components/storefront/PublicSectionTabs'
import { Suspense } from 'react'
import type { Metadata } from 'next'
import type { SectionType, PostType } from '@/lib/supabase/types'

interface Params {
  params: Promise<{ handle: string; locale: string }>
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { handle } = await params
  const cleanHandle = handle.replace('%40', '').replace('@', '')

  const supabase = await createClient()
  const { data: creator } = await supabase
    .from('creator_profiles')
    .select('handle, bio, profiles(full_name, full_name_ar)')
    .eq('handle', cleanHandle)
    .single()

  if (!creator) return { title: 'Creator Not Found' }

  const profile = creator.profiles as unknown as { full_name: string | null; full_name_ar: string | null } | null
  const name = profile?.full_name_ar ?? profile?.full_name ?? `@${creator.handle}`

  return {
    title: `${name} | ShopMena`,
    description: creator.bio ?? `تسوق منتجات ${name} على شوب مينا`,
    openGraph: {
      title: `${name} | ShopMena`,
      description: creator.bio ?? undefined,
    },
  }
}

export default async function PublicStorefrontPage({ params }: Params) {
  const { handle } = await params
  const cleanHandle = handle.replace('%40', '').replace('@', '')

  const supabase = await createClient()

  const { data: creator } = await supabase
    .from('creator_profiles')
    .select('*, profiles(full_name, full_name_ar, avatar_url)')
    .eq('handle', cleanHandle)
    .single()

  if (!creator) notFound()

  const profile = creator.profiles as { full_name: string | null; full_name_ar: string | null; avatar_url: string | null } | null
  const displayName = profile?.full_name_ar ?? profile?.full_name ?? `@${creator.handle}`
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? 'https://shopmena.com'

  // Fetch sections
  const { data: rawSections } = await supabase
    .from('storefront_sections')
    .select('id, name, type, display_order')
    .eq('creator_id', creator.id)
    .order('display_order', { ascending: true })

  const sections = await Promise.all(
    (rawSections ?? []).map(async (section) => {
      if (section.type === 'shelves') {
        const { data: shelves } = await supabase
          .from('shelves')
          .select('id, name, display_order, shelf_items(count)')
          .eq('section_id', section.id)
          .order('display_order', { ascending: true })

        return {
          id: section.id,
          name: section.name,
          type: section.type as SectionType,
          shelves: (shelves ?? []).map((s) => ({
            id: s.id,
            name: s.name,
            item_count: parseInt(String((s.shelf_items as unknown as { count: string }[])?.[0]?.count ?? '0')),
          })),
        }
      } else {
        const { data: posts } = await supabase
          .from('posts')
          .select('id, type, image_url, display_order, post_products(count)')
          .eq('section_id', section.id)
          .order('display_order', { ascending: true })

        return {
          id: section.id,
          name: section.name,
          type: section.type as SectionType,
          posts: (posts ?? []).map((p) => ({
            id: p.id,
            type: p.type as PostType,
            image_url: p.image_url,
            product_count: parseInt(String((p.post_products as unknown as { count: string }[])?.[0]?.count ?? '0')),
          })),
        }
      }
    })
  )

  return (
    <div className="min-h-screen bg-[#FAF9F6]">
      <Navbar />

      <main>
        {/* Creator header */}
        <div className="bg-gradient-to-br from-[#0D0D0D] to-[#2a2a2a] py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 text-center">
            <div className="w-20 h-20 rounded-2xl bg-[#C8A97E] border-2 border-white/20 flex items-center justify-center text-[#0D0D0D] font-bold text-3xl mx-auto mb-4 shadow-xl">
              {displayName.charAt(0)}
            </div>

            <h1 className="text-2xl font-bold text-white mb-1">{displayName}</h1>
            <p className="text-white/50 text-sm mb-3">@{creator.handle}</p>

            {creator.bio_ar && (
              <p className="text-white/70 text-sm max-w-md mx-auto mb-4">{creator.bio_ar}</p>
            )}

            {creator.niche && creator.niche.length > 0 && (
              <div className="flex flex-wrap justify-center gap-2">
                {creator.niche.map((tag: string) => (
                  <Badge key={tag} className="bg-white/10 text-white border-white/20 border text-xs hover:bg-white/20">
                    {tag}
                  </Badge>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Sections */}
        <div className="mx-auto max-w-4xl px-4 sm:px-6 py-10">
          <Suspense>
            <PublicSectionTabs handle={cleanHandle} sections={sections} appUrl={appUrl} />
          </Suspense>
        </div>
      </main>

      <footer className="border-t border-[#0D0D0D]/8 py-8 text-center">
        <p className="text-sm text-[#0D0D0D]/35">
          مدعوم بـ{' '}
          <a href="/" className="text-[#C8A97E] font-medium hover:underline">ShopMena</a>
        </p>
      </footer>
    </div>
  )
}
