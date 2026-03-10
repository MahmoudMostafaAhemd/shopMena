'use client'

import { useSearchParams, useRouter } from 'next/navigation'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ShoppingBag, ExternalLink, ImageIcon } from 'lucide-react'
import type { SectionType, PostType } from '@/lib/supabase/types'

interface PublicShelf {
  id: string
  name: string
  item_count: number
}

interface PublicPost {
  id: string
  type: PostType
  image_url: string | null
  product_count: number
}

interface PublicSection {
  id: string
  name: string
  type: SectionType
  shelves?: PublicShelf[]
  posts?: PublicPost[]
}

interface Props {
  handle: string
  sections: PublicSection[]
  appUrl: string
}

const TYPE_LABEL: Record<PostType, string> = {
  instagram: 'Instagram',
  tiktok: 'TikTok',
  youtube: 'YouTube',
  manual: 'منشور',
}

export function PublicSectionTabs({ handle, sections, appUrl }: Props) {
  const searchParams = useSearchParams()
  const router = useRouter()
  const tabParam = searchParams.get('tab')
  const defaultTab = tabParam ?? sections[0]?.id ?? ''

  function handleTabChange(value: string) {
    const url = new URL(window.location.href)
    url.searchParams.set('tab', value)
    router.replace(url.pathname + url.search)
  }

  if (!sections.length) {
    return (
      <div className="text-center py-16 text-[#0D0D0D]/40">
        <ShoppingBag className="h-12 w-12 mx-auto mb-4 text-[#0D0D0D]/20" />
        <p>لا توجد أقسام حتى الآن</p>
      </div>
    )
  }

  return (
    <Tabs value={defaultTab} onValueChange={handleTabChange}>
      <TabsList className="mb-6 overflow-x-auto">
        {sections.map((s) => (
          <TabsTrigger key={s.id} value={s.id}>
            {s.name}
          </TabsTrigger>
        ))}
      </TabsList>

      {sections.map((section) => (
        <TabsContent key={section.id} value={section.id}>
          {section.type === 'shelves' ? (
            <div className="space-y-3">
              {(section.shelves ?? []).length === 0 ? (
                <div className="text-center py-12 text-[#0D0D0D]/40">
                  <ShoppingBag className="h-10 w-10 mx-auto mb-3 text-[#0D0D0D]/15" />
                  <p>لا توجد أرفف بعد</p>
                </div>
              ) : (
                (section.shelves ?? []).map((shelf) => (
                  <a
                    key={shelf.id}
                    href={`/@${handle}/shelves/${shelf.id}`}
                    className="group flex items-center justify-between p-4 bg-white rounded-2xl border border-[#0D0D0D]/8 hover:shadow-md hover:border-[#C8A97E]/30 transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#C8A97E]/10 flex items-center justify-center">
                        <ShoppingBag className="h-5 w-5 text-[#C8A97E]" />
                      </div>
                      <div>
                        <p className="font-semibold text-[#0D0D0D]">{shelf.name}</p>
                        <p className="text-xs text-[#0D0D0D]/40">{shelf.item_count} منتج</p>
                      </div>
                    </div>
                    <ExternalLink className="h-4 w-4 text-[#0D0D0D]/25 group-hover:text-[#C8A97E] transition-colors" />
                  </a>
                ))
              )}
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-3">
              {(section.posts ?? []).length === 0 ? (
                <div className="col-span-3 text-center py-12 text-[#0D0D0D]/40">
                  <ImageIcon className="h-10 w-10 mx-auto mb-3 text-[#0D0D0D]/15" />
                  <p>لا توجد منشورات بعد</p>
                </div>
              ) : (
                (section.posts ?? []).map((post) => (
                  <a
                    key={post.id}
                    href={`/@${handle}/posts/${post.id}`}
                    className="group relative aspect-square bg-[#0D0D0D]/6 rounded-2xl overflow-hidden hover:shadow-lg transition-all"
                  >
                    {post.image_url ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={post.image_url}
                        alt=""
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <ImageIcon className="h-8 w-8 text-[#0D0D0D]/20" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="absolute bottom-0 inset-x-0 p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <p className="text-white text-xs">{post.product_count} منتج</p>
                    </div>
                    <div className="absolute top-2 start-2">
                      <span className="bg-black/50 text-white text-[9px] px-1.5 py-0.5 rounded-full">
                        {TYPE_LABEL[post.type]}
                      </span>
                    </div>
                  </a>
                ))
              )}
            </div>
          )}
        </TabsContent>
      ))}
    </Tabs>
  )
}
