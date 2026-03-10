'use client'

import { Link } from '@/lib/i18n/navigation'
import { ShoppingBag, MoreHorizontal } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from '@/lib/i18n/navigation'
import { toast } from 'sonner'

interface Props {
  shelf: {
    id: string
    name: string
    item_count: number
    preview_images: string[]
  }
}

export function ShelfCard({ shelf }: Props) {
  const supabase = createClient()
  const router = useRouter()

  async function handleDelete() {
    const { error } = await supabase.from('shelves').delete().eq('id', shelf.id)
    if (error) { toast.error('فشل الحذف'); return }
    toast.success('تم حذف الرف')
    router.refresh()
  }

  // Fill up to 4 slots; empty slots show placeholder
  const slots = Array.from({ length: 4 }, (_, i) => shelf.preview_images[i] ?? null)

  return (
    <div className="group">
      {/* Image strip — no gaps, flush edge-to-edge, drop shadow beneath */}
      <div
        className="relative overflow-hidden rounded-xl"
        style={{ boxShadow: '0 6px 16px -4px rgba(0,0,0,0.14)' }}
      >
        <div className="grid grid-cols-4">
          {slots.map((imgUrl, i) => (
            <Link key={i} href={`/dashboard/storefront/shelves/${shelf.id}`}>
              <div className="aspect-square bg-[#F0EFEC] overflow-hidden">
                {imgUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={imgUrl} alt="" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <ShoppingBag className="h-5 w-5 text-[#0D0D0D]/15" />
                  </div>
                )}
              </div>
            </Link>
          ))}
        </div>

        {/* ⋯ options button — top-right, visible on hover */}
        <div className="absolute top-0 end-0 -translate-y-1 translate-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="p-1.5 rounded-lg bg-white border border-[#0D0D0D]/10 shadow-sm hover:bg-[#FAF9F6] transition-colors">
                <MoreHorizontal className="h-3.5 w-3.5 text-[#0D0D0D]/50" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="text-sm">
              <DropdownMenuItem asChild>
                <Link href={`/dashboard/storefront/shelves/${shelf.id}`}>
                  فتح الرف
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem
                className="text-red-500 focus:text-red-500"
                onClick={handleDelete}
              >
                حذف الرف
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Shelf info */}
      <div className="mt-2.5 flex items-start justify-between gap-2">
        <Link href={`/dashboard/storefront/shelves/${shelf.id}`} className="flex-1">
          <p className="font-bold text-sm text-[#0D0D0D] leading-tight">{shelf.name}</p>
          <p className="text-xs text-[#0D0D0D]/40 mt-0.5">{shelf.item_count} منتج</p>
        </Link>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="p-1 text-[#0D0D0D]/30 hover:text-[#0D0D0D]/60 transition-colors mt-0.5 shrink-0">
              <MoreHorizontal className="h-4 w-4" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="text-sm">
            <DropdownMenuItem asChild>
              <Link href={`/dashboard/storefront/shelves/${shelf.id}`}>
                فتح الرف
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem
              className="text-red-500 focus:text-red-500"
              onClick={handleDelete}
            >
              حذف الرف
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  )
}
