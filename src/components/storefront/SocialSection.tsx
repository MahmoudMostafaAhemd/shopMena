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
  rectSortingStrategy,
  arrayMove,
} from '@dnd-kit/sortable'
import { SortablePostItem } from './SortablePostItem'
import { AddPostCard } from './AddPostCard'
import type { PostType } from '@/lib/supabase/types'

interface PostWithCount {
  id: string
  type: PostType
  image_url: string | null
  display_order: number
  product_count: number
}

interface Props {
  creatorId: string
  sectionId: string
  initialPosts: PostWithCount[]
}

export function SocialSection({ creatorId, sectionId, initialPosts }: Props) {
  const supabase = createClient()
  const [posts, setPosts] = useState(initialPosts)

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }))

  async function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event
    if (!over || active.id === over.id) return

    const oldIdx = posts.findIndex((p) => p.id === active.id)
    const newIdx = posts.findIndex((p) => p.id === over.id)
    const reordered = arrayMove(posts, oldIdx, newIdx)
    setPosts(reordered)

    await Promise.all(
      reordered.map((post, i) =>
        supabase.from('posts').update({ display_order: i }).eq('id', post.id)
      )
    )
  }

  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <div className="grid grid-cols-3 gap-3">
        <AddPostCard creatorId={creatorId} sectionId={sectionId} nextOrder={posts.length} />
        <SortableContext items={posts.map((p) => p.id)} strategy={rectSortingStrategy}>
          {posts.map((post) => (
            <SortablePostItem key={post.id} post={post} />
          ))}
        </SortableContext>
      </div>
    </DndContext>
  )
}
