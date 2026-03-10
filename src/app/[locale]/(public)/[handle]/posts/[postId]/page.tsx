import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import { Navbar } from '@/components/layout/Navbar'
import { ShoppingBag, ExternalLink, ChevronLeft, ImageIcon } from 'lucide-react'
import type { Metadata } from 'next'
import type { PostType } from '@/lib/supabase/types'

interface Params {
  params: Promise<{ handle: string; postId: string; locale: string }>
}

const TYPE_LABEL: Record<PostType, string> = {
  instagram: 'Instagram',
  tiktok: 'TikTok',
  youtube: 'YouTube',
  manual: 'منشور',
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { handle, postId } = await params
  const cleanHandle = handle.replace('%40', '').replace('@', '')
  const supabase = await createClient()

  const { data: post } = await supabase
    .from('posts')
    .select('type, creator_profiles!inner(handle)')
    .eq('id', postId)
    .single()

  const creatorProfile = post?.creator_profiles as unknown as { handle: string } | null
  if (!post || creatorProfile?.handle !== cleanHandle) return { title: 'Not Found' }

  return { title: `${TYPE_LABEL[post.type as PostType]} | ShopMena` }
}

export default async function PublicPostDetailPage({ params }: Params) {
  const { handle, postId } = await params
  const cleanHandle = handle.replace('%40', '').replace('@', '')

  const supabase = await createClient()

  // Verify post belongs to this creator
  const { data: post } = await supabase
    .from('posts')
    .select('id, type, source_url, image_url, creator_id, creator_profiles!inner(handle)')
    .eq('id', postId)
    .single()

  const creatorProfile = post?.creator_profiles as unknown as { handle: string } | null
  if (!post || creatorProfile?.handle !== cleanHandle) notFound()

  // Fetch post products with links
  const { data: products } = await supabase
    .from('post_products')
    .select('id, display_order, affiliate_links(id, link_code, title, image_url, original_url)')
    .eq('post_id', postId)
    .order('display_order', { ascending: true })

  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? 'https://shopmena.com'
  const postType = post.type as PostType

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
          <span className="text-[#0D0D0D]">{TYPE_LABEL[postType]}</span>
        </div>

        {/* Post image */}
        <div className="bg-white rounded-2xl border border-[#0D0D0D]/8 overflow-hidden mb-8 max-w-lg mx-auto">
          <div className="aspect-square bg-[#0D0D0D]/6 flex items-center justify-center">
            {post.image_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={post.image_url} alt="" className="w-full h-full object-cover" />
            ) : (
              <ImageIcon className="h-16 w-16 text-[#0D0D0D]/15" />
            )}
          </div>
          {post.source_url && (
            <div className="p-3 border-t border-[#0D0D0D]/6">
              <a
                href={post.source_url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-[#C8A97E] hover:underline flex items-center gap-1"
              >
                <ExternalLink className="h-3 w-3" />
                <span className="truncate">{post.source_url}</span>
              </a>
            </div>
          )}
        </div>

        {/* Products */}
        <h2 className="text-lg font-bold text-[#0D0D0D] mb-4">المنتجات ({products?.length ?? 0})</h2>

        {!products?.length ? (
          <div className="text-center py-12 text-[#0D0D0D]/40">
            <ShoppingBag className="h-10 w-10 mx-auto mb-3 text-[#0D0D0D]/15" />
            <p>لا توجد منتجات مرتبطة بهذا المنشور</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {products.map((item) => {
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
