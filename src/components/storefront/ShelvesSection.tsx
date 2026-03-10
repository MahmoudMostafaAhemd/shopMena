'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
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
  verticalListSortingStrategy,
  arrayMove,
} from '@dnd-kit/sortable'
import { SortableShelfItem } from './SortableShelfItem'
import { CreateShelfInput } from './CreateShelfInput'
import { Layers } from 'lucide-react'

interface ShelfWithPreview {
  id: string
  name: string
  display_order: number
  item_count: number
  preview_images: string[]
}

interface Props {
  creatorId: string
  sectionId: string
  initialShelves: ShelfWithPreview[]
}

export function ShelvesSection({ creatorId, sectionId, initialShelves }: Props) {
  const supabase = createClient()
  const [shelves, setShelves] = useState(initialShelves)

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }))

  async function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event
    if (!over || active.id === over.id) return

    const oldIdx = shelves.findIndex((s) => s.id === active.id)
    const newIdx = shelves.findIndex((s) => s.id === over.id)
    const reordered = arrayMove(shelves, oldIdx, newIdx)
    setShelves(reordered)

    await Promise.all(
      reordered.map((shelf, i) =>
        supabase.from('shelves').update({ display_order: i }).eq('id', shelf.id)
      )
    )
  }

  return (
    <div className="space-y-6">
      {!shelves.length ? (
        <div className="text-center py-16 border-2 border-dashed border-[#0D0D0D]/8 rounded-2xl">
          <Layers className="h-8 w-8 mx-auto mb-3 text-[#0D0D0D]/15" />
          <p className="text-[#0D0D0D]/40 text-sm">لا توجد أرفف بعد</p>
        </div>
      ) : (
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <SortableContext items={shelves.map((s) => s.id)} strategy={verticalListSortingStrategy}>
            {shelves.map((shelf) => (
              <SortableShelfItem key={shelf.id} shelf={shelf} />
            ))}
          </SortableContext>
        </DndContext>
      )}

      <CreateShelfInput
        creatorId={creatorId}
        sectionId={sectionId}
        nextOrder={shelves.length}
      />
    </div>
  )
}
