'use client'

import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { AlignJustify } from 'lucide-react'
import { ShelfCard } from './ShelfCard'

interface ShelfWithPreview {
  id: string
  name: string
  display_order: number
  item_count: number
  preview_images: string[]
}

interface Props {
  shelf: ShelfWithPreview
}

export function SortableShelfItem({ shelf }: Props) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: shelf.id,
  })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
  }

  return (
    <div ref={setNodeRef} style={style} className="relative">
      {/* ≡ drag handle — top-right */}
      <div
        {...attributes}
        {...listeners}
        className="absolute top-0 end-0 z-10 p-1.5 cursor-grab active:cursor-grabbing text-[#0D0D0D]/25 hover:text-[#0D0D0D]/50 transition-colors"
        title="سحب لإعادة الترتيب"
      >
        <AlignJustify className="h-4 w-4" />
      </div>

      <ShelfCard shelf={shelf} />
    </div>
  )
}
