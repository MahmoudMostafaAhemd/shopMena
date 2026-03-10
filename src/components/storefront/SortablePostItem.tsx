'use client'

import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { PostCard } from './PostCard'
import type { PostType } from '@/lib/supabase/types'

interface PostWithCount {
  id: string
  type: PostType
  image_url: string | null
  product_count: number
}

interface Props {
  post: PostWithCount
}

export function SortablePostItem({ post }: Props) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: post.id,
  })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
  }

  return (
    <div ref={setNodeRef} style={style}>
      <PostCard
        post={post}
        dragHandleProps={{ ...attributes, ...listeners }}
      />
    </div>
  )
}
