'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Link } from '@/lib/i18n/navigation'
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core'
import {
  SortableContext,
  rectSortingStrategy,
  arrayMove,
  useSortable,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { AddProductModal } from '@/components/storefront/AddProductModal'
import { Button } from '@/components/ui/button'
import { Plus, ShoppingBag, GripVertical, ImageIcon, Loader2, ChevronLeft, Trash2 } from 'lucide-react'
import { toast } from 'sonner'
import type { PostType } from '@/lib/supabase/types'

interface PostProduct {
  id: string
  link_id: string
  display_order: number
  affiliate_links: {
    id: string
    title: string | null
    image_url: string | null
    original_url: string
    link_code: string
  }
}

interface Post {
  id: string
  type: PostType
  source_url: string | null
  image_url: string | null
  creator_id: string
}

const TYPE_LABEL: Record<PostType, string> = {
  instagram: 'Instagram',
  tiktok: 'TikTok',
  youtube: 'YouTube',
  manual: 'منشور يدوي',
}

function SortableProduct({ item, onRemove }: { item: PostProduct; onRemove: () => void }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: item.id })
  const style = { transform: CSS.Transform.toString(transform), transition, opacity: isDragging ? 0.5 : 1 }
  const link = item.affiliate_links

  return (
    <div ref={setNodeRef} style={style} className="group bg-white rounded-2xl border border-[#0D0D0D]/8 overflow-hidden hover:shadow-md transition-shadow">
      <div className="aspect-square bg-[#0D0D0D]/4 relative">
        {link?.image_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={link.image_url} alt="" className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <ShoppingBag className="h-8 w-8 text-[#0D0D0D]/15" />
          </div>
        )}
        <div className="absolute top-1.5 end-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={onRemove}
            className="bg-white rounded-lg p-1.5 shadow-md hover:bg-red-50 text-red-500"
          >
            <Trash2 className="h-3 w-3" />
          </button>
        </div>
      </div>
      <div className="p-3 flex items-center gap-2">
        <div
          {...attributes}
          {...listeners}
          className="p-1 cursor-grab active:cursor-grabbing text-[#0D0D0D]/20 hover:text-[#0D0D0D]/50"
        >
          <GripVertical className="h-4 w-4" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-[#0D0D0D] truncate">{link?.title ?? 'منتج'}</p>
          <p className="text-[10px] text-[#0D0D0D]/35 truncate">{link?.original_url}</p>
        </div>
      </div>
    </div>
  )
}

export default function PostDetailPage() {
  const params = useParams()
  const postId = params.postId as string
  const supabase = createClient()

  const [post, setPost] = useState<Post | null>(null)
  const [products, setProducts] = useState<PostProduct[]>([])
  const [loading, setLoading] = useState(true)
  const [addOpen, setAddOpen] = useState(false)

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }))

  async function loadProducts() {
    const { data } = await supabase
      .from('post_products')
      .select('id, link_id, display_order, affiliate_links(id, title, image_url, original_url, link_code)')
      .eq('post_id', postId)
      .order('display_order', { ascending: true })
    setProducts((data ?? []) as unknown as PostProduct[])
  }

  useEffect(() => {
    async function load() {
      const [{ data: postData }] = await Promise.all([
        supabase.from('posts').select('id, type, source_url, image_url, creator_id').eq('id', postId).single(),
        loadProducts(),
      ])
      setPost(postData as Post | null)
      setLoading(false)
    }
    load()
  }, [postId]) // eslint-disable-line react-hooks/exhaustive-deps

  async function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event
    if (!over || active.id === over.id) return
    const oldIdx = products.findIndex((p) => p.id === active.id)
    const newIdx = products.findIndex((p) => p.id === over.id)
    const reordered = arrayMove(products, oldIdx, newIdx)
    setProducts(reordered)
    await Promise.all(
      reordered.map((item, i) =>
        supabase.from('post_products').update({ display_order: i }).eq('id', item.id)
      )
    )
  }

  async function handleRemove(itemId: string) {
    const { error } = await supabase.from('post_products').delete().eq('id', itemId)
    if (error) { toast.error('فشل الحذف'); return }
    setProducts((prev) => prev.filter((p) => p.id !== itemId))
    toast.success('تم حذف المنتج من المنشور')
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-16">
        <Loader2 className="h-6 w-6 animate-spin text-[#C8A97E]" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-[#0D0D0D]/50">
        <Link href="/dashboard/storefront" className="hover:text-[#0D0D0D] transition-colors flex items-center gap-1">
          <ChevronLeft className="h-3.5 w-3.5 rtl:rotate-180" />
          واجهتي
        </Link>
        <span>/</span>
        <span className="text-[#0D0D0D]">{post ? TYPE_LABEL[post.type] : 'منشور'}</span>
      </div>

      {/* Post image (large) */}
      <div className="bg-white rounded-2xl border border-[#0D0D0D]/8 overflow-hidden">
        <div className="aspect-video bg-[#0D0D0D]/6 flex items-center justify-center">
          {post?.image_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={post.image_url} alt="" className="w-full h-full object-cover" />
          ) : (
            <ImageIcon className="h-12 w-12 text-[#0D0D0D]/15" />
          )}
        </div>
        {post?.source_url && (
          <div className="p-3 border-t border-[#0D0D0D]/6">
            <a
              href={post.source_url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-[#C8A97E] hover:underline truncate block"
            >
              {post.source_url}
            </a>
          </div>
        )}
      </div>

      {/* Products */}
      <div className="flex items-center justify-between">
        <h2 className="font-semibold text-[#0D0D0D]">المنتجات ({products.length})</h2>
        <Button
          onClick={() => setAddOpen(true)}
          size="sm"
          className="bg-[#0D0D0D] text-white hover:bg-[#C8A97E] hover:text-[#0D0D0D] transition-all"
        >
          <Plus className="h-3.5 w-3.5 me-1.5" />
          إضافة منتج
        </Button>
      </div>

      {!products.length ? (
        <div className="text-center py-12 border-2 border-dashed border-[#0D0D0D]/8 rounded-2xl">
          <ShoppingBag className="h-8 w-8 mx-auto mb-2 text-[#0D0D0D]/15" />
          <p className="text-[#0D0D0D]/40 text-sm mb-3">لا توجد منتجات مرتبطة بهذا المنشور</p>
          <Button size="sm" onClick={() => setAddOpen(true)} className="bg-[#0D0D0D] text-white hover:bg-[#C8A97E] hover:text-[#0D0D0D] transition-all">
            <Plus className="h-3.5 w-3.5 me-1.5" />
            إضافة منتج
          </Button>
        </div>
      ) : (
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            <SortableContext items={products.map((p) => p.id)} strategy={rectSortingStrategy}>
              {products.map((item) => (
                <SortableProduct key={item.id} item={item} onRemove={() => handleRemove(item.id)} />
              ))}
            </SortableContext>
          </div>
        </DndContext>
      )}

      {post && (
        <AddProductModal
          open={addOpen}
          onOpenChange={(open) => {
            setAddOpen(open)
            if (!open) loadProducts()
          }}
          creatorId={post.creator_id}
          postId={postId}
        />
      )}
    </div>
  )
}
