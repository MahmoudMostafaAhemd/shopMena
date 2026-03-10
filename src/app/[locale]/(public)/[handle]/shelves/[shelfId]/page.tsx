import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import { Navbar } from '@/components/layout/Navbar'
import { ShoppingBag, ExternalLink, ChevronLeft } from 'lucide-react'
import type { Metadata } from 'next'

interface Params {
  params: Promise<{ handle: string; shelfId: string; locale: string }>
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { handle, shelfId } = await params
  const cleanHandle = handle.replace('%40', '').replace('@', '')
  const supabase = await createClient()

  const { data: shelf } = await supabase
    .from('shelves')
    .select('name, creator_id, creator_profiles!inner(handle)')
    .eq('id', shelfId)
    .single()

  const creatorProfile = shelf?.creator_profiles as unknown as { handle: string } | null
  if (!shelf || creatorProfile?.handle !== cleanHandle) return { title: 'Not Found' }

  return { title: `${shelf.name} | ShopMena` }
}

export default async function PublicShelfDetailPage({ params }: Params) {
  const { handle, shelfId } = await params
  const cleanHandle = handle.replace('%40', '').replace('@', '')

  const supabase = await createClient()

  // Verify shelf belongs to this creator
  const { data: shelf } = await supabase
    .from('shelves')
    .select('id, name, creator_id, creator_profiles!inner(handle)')
    .eq('id', shelfId)
    .single()

  const creatorProfile = shelf?.creator_profiles as unknown as { handle: string } | null
  if (!shelf || creatorProfile?.handle !== cleanHandle) notFound()

  // Fetch shelf items with links
  const { data: items } = await supabase
    .from('shelf_items')
    .select('id, display_order, affiliate_links(id, link_code, title, image_url, original_url)')
    .eq('shelf_id', shelfId)
    .order('display_order', { ascending: true })

  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? 'https://shopmena.com'

  return (
    <div className="min-h-screen bg-[#FAF9F6]">
      <Navbar />

      <main className="mx-auto max-w-4xl px-4 sm:px-6 py-10">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-[#0D0D0D]/50 mb-6">
          <a
            href={`/@${cleanHandle}`}
            className="hover:text-[#0D0D0D] transition-colors flex items-center gap-1"
          >
            <ChevronLeft className="h-3.5 w-3.5 rtl:rotate-180" />
            @{cleanHandle}
          </a>
          <span>/</span>
          <span className="text-[#0D0D0D]">{shelf.name}</span>
        </div>

        <h1 className="text-2xl font-bold text-[#0D0D0D] mb-6">{shelf.name}</h1>

        {!items?.length ? (
          <div className="text-center py-16 text-[#0D0D0D]/40">
            <ShoppingBag className="h-12 w-12 mx-auto mb-4 text-[#0D0D0D]/20" />
            <p>لا توجد منتجات في هذا الرف</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {items.map((item) => {
              const link = item.affiliate_links as unknown as {
                id: string
                link_code: string
                title: string | null
                image_url: string | null
                original_url: string
              } | null
              if (!link) return null

              return (
                <a
                  key={item.id}
                  href={`${appUrl}/r/${link.link_code}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block bg-white rounded-2xl border border-[#0D0D0D]/8 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="aspect-square bg-[#0D0D0D]/4 relative">
                    {link.image_url ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={link.image_url} alt={link.title ?? ''} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <ShoppingBag className="h-12 w-12 text-[#0D0D0D]/15" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-[#0D0D0D]/0 group-hover:bg-[#0D0D0D]/10 transition-all flex items-center justify-center opacity-0 group-hover:opacity-100">
                      <div className="bg-white rounded-xl px-4 py-2 flex items-center gap-2 text-sm font-semibold text-[#0D0D0D] shadow-lg">
                        <ExternalLink className="h-3.5 w-3.5" />
                        تسوق الآن
                      </div>
                    </div>
                  </div>
                  <div className="p-4">
                    <p className="font-medium text-[#0D0D0D] text-sm line-clamp-2">
                      {link.title ?? 'منتج'}
                    </p>
                    <p className="text-xs text-[#0D0D0D]/35 mt-1 truncate">{link.original_url}</p>
                  </div>
                </a>
              )
            })}
          </div>
        )}
      </main>

      <footer className="border-t border-[#0D0D0D]/8 py-8 text-center mt-12">
        <p className="text-sm text-[#0D0D0D]/35">
          مدعوم بـ{' '}
          <a href="/" className="text-[#C8A97E] font-medium hover:underline">ShopMena</a>
        </p>
      </footer>
    </div>
  )
}
