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
import { Plus, ShoppingBag, GripVertical, Loader2, ChevronLeft, Trash2 } from 'lucide-react'
import { toast } from 'sonner'

interface ShelfItem {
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

function SortableProduct({ item, onRemove }: { item: ShelfItem; onRemove: () => void }) {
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
        <div className="absolute top-1.5 end-1.5 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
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

export default function ShelfDetailPage() {
  const params = useParams()
  const shelfId = params.shelfId as string
  const supabase = createClient()

  const [shelf, setShelf] = useState<{ id: string; name: string; creator_id: string } | null>(null)
  const [items, setItems] = useState<ShelfItem[]>([])
  const [loading, setLoading] = useState(true)
  const [addOpen, setAddOpen] = useState(false)

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }))

  useEffect(() => {
    async function load() {
      const [{ data: shelfData }, { data: itemsData }] = await Promise.all([
        supabase.from('shelves').select('id, name, creator_id').eq('id', shelfId).single(),
        supabase
          .from('shelf_items')
          .select('id, link_id, display_order, affiliate_links(id, title, image_url, original_url, link_code)')
          .eq('shelf_id', shelfId)
          .order('display_order', { ascending: true }),
      ])
      setShelf(shelfData)
      setItems((itemsData ?? []) as unknown as ShelfItem[])
      setLoading(false)
    }
    load()
  }, [shelfId]) // eslint-disable-line react-hooks/exhaustive-deps

  async function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event
    if (!over || active.id === over.id) return
    const oldIdx = items.findIndex((i) => i.id === active.id)
    const newIdx = items.findIndex((i) => i.id === over.id)
    const reordered = arrayMove(items, oldIdx, newIdx)
    setItems(reordered)
    await Promise.all(
      reordered.map((item, i) =>
        supabase.from('shelf_items').update({ display_order: i }).eq('id', item.id)
      )
    )
  }

  async function handleRemove(itemId: string) {
    const { error } = await supabase.from('shelf_items').delete().eq('id', itemId)
    if (error) { toast.error('فشل الحذف'); return }
    setItems((prev) => prev.filter((i) => i.id !== itemId))
    toast.success('تم حذف المنتج من الرف')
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
        <span className="text-[#0D0D0D]">{shelf?.name}</span>
      </div>

      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-[#0D0D0D]">{shelf?.name}</h1>
        <Button
          onClick={() => setAddOpen(true)}
          className="bg-[#0D0D0D] text-white hover:bg-[#C8A97E] hover:text-[#0D0D0D] transition-all"
          size="sm"
        >
          <Plus className="h-3.5 w-3.5 me-1.5" />
          إضافة منتج
        </Button>
      </div>

      {/* Products grid */}
      {!items.length ? (
        <div className="text-center py-16 border-2 border-dashed border-[#0D0D0D]/8 rounded-2xl">
          <ShoppingBag className="h-10 w-10 mx-auto mb-3 text-[#0D0D0D]/15" />
          <p className="text-[#0D0D0D]/40 text-sm mb-3">الرف فارغ. أضف منتجاتك الأولى</p>
          <Button size="sm" onClick={() => setAddOpen(true)} className="bg-[#0D0D0D] text-white hover:bg-[#C8A97E] hover:text-[#0D0D0D] transition-all">
            <Plus className="h-3.5 w-3.5 me-1.5" />
            إضافة منتج
          </Button>
        </div>
      ) : (
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            <SortableContext items={items.map((i) => i.id)} strategy={rectSortingStrategy}>
              {items.map((item) => (
                <SortableProduct key={item.id} item={item} onRemove={() => handleRemove(item.id)} />
              ))}
            </SortableContext>
          </div>
        </DndContext>
      )}

      {shelf && (
        <AddProductModal
          open={addOpen}
          onOpenChange={(open) => {
            setAddOpen(open)
            if (!open) {
              // Reload items after adding
              supabase
                .from('shelf_items')
                .select('id, link_id, display_order, affiliate_links(id, title, image_url, original_url, link_code)')
                .eq('shelf_id', shelfId)
                .order('display_order', { ascending: true })
                .then(({ data }) => setItems((data ?? []) as unknown as ShelfItem[]))
            }
          }}
          creatorId={shelf.creator_id}
          shelfId={shelfId}
        />
      )}
    </div>
  )
}
