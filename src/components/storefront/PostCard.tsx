'use client'

import { useRouter } from '@/lib/i18n/navigation'
import { ImageIcon, AlignJustify, MoreHorizontal } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { createClient } from '@/lib/supabase/client'
import { toast } from 'sonner'
import type { PostType } from '@/lib/supabase/types'

interface Props {
  post: {
    id: string
    type: PostType
    image_url: string | null
    product_count: number
  }
  /** Drag handle props passed from SortablePostItem */
  dragHandleProps?: React.HTMLAttributes<HTMLDivElement>
  onNavigate?: () => void
}

export function PostCard({ post, dragHandleProps, onNavigate }: Props) {
  const supabase = createClient()
  const router = useRouter()

  async function handleDelete() {
    const { error } = await supabase.from('posts').delete().eq('id', post.id)
    if (error) { toast.error('فشل الحذف'); return }
    toast.success('تم حذف المنشور')
    router.refresh()
  }

  function handleCardClick() {
    router.push(`/dashboard/storefront/posts/${post.id}`)
    onNavigate?.()
  }

  return (
    <div className="group relative aspect-square bg-[#0D0D0D]/6 rounded-2xl overflow-hidden">
      {/* Photo */}
      {post.image_url ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={post.image_url}
          alt=""
          onClick={handleCardClick}
          className="w-full h-full object-cover cursor-pointer"
        />
      ) : (
        <div
          onClick={handleCardClick}
          className="w-full h-full flex items-center justify-center cursor-pointer"
        >
          <ImageIcon className="h-8 w-8 text-[#0D0D0D]/20" />
        </div>
      )}

      {/* ≡ drag handle — top-right */}
      {dragHandleProps && (
        <div
          {...dragHandleProps}
          className="absolute top-2 end-2 p-1.5 bg-white/80 backdrop-blur-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity cursor-grab active:cursor-grabbing shadow-sm"
        >
          <AlignJustify className="h-3.5 w-3.5 text-[#0D0D0D]/60" />
        </div>
      )}

      {/* ⋯ options — bottom-right */}
      <div className="absolute bottom-2 end-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="p-1.5 bg-white/80 backdrop-blur-sm rounded-lg shadow-sm hover:bg-white transition-colors">
              <MoreHorizontal className="h-3.5 w-3.5 text-[#0D0D0D]/60" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="text-sm">
            <DropdownMenuItem onClick={handleCardClick}>
              فتح المنشور
            </DropdownMenuItem>
            <DropdownMenuItem
              className="text-red-500 focus:text-red-500"
              onClick={handleDelete}
            >
              حذف المنشور
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Product count badge — bottom-left */}
      {post.product_count > 0 && (
        <div className="absolute bottom-2 start-2 bg-black/50 backdrop-blur-sm text-white text-[9px] font-semibold px-1.5 py-0.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
          {post.product_count} منتج
        </div>
      )}
    </div>
  )
}
