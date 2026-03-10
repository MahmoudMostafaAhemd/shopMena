'use client'

import { useRouter } from '@/lib/i18n/navigation'
import { createClient } from '@/lib/supabase/client'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { PickExistingLinkTab } from './PickExistingLinkTab'
import { CreateNewLinkTab } from './CreateNewLinkTab'

interface Props {
  open: boolean
  onOpenChange: (open: boolean) => void
  creatorId: string
  /** Insert into shelf_items when shelfId provided */
  shelfId?: string
  /** Insert into post_products when postId provided */
  postId?: string
}

export function AddProductModal({ open, onOpenChange, creatorId, shelfId, postId }: Props) {
  const supabase = createClient()
  const router = useRouter()

  async function insertLink(linkId: string) {
    if (shelfId) {
      const { data: last } = await supabase
        .from('shelf_items')
        .select('display_order')
        .eq('shelf_id', shelfId)
        .order('display_order', { ascending: false })
        .limit(1)
        .single()

      const nextOrder = last ? last.display_order + 1 : 0
      const { error } = await supabase.from('shelf_items').insert({
        shelf_id: shelfId,
        link_id: linkId,
        display_order: nextOrder,
      })
      if (error && error.code !== '23505') throw error
    } else if (postId) {
      const { data: last } = await supabase
        .from('post_products')
        .select('display_order')
        .eq('post_id', postId)
        .order('display_order', { ascending: false })
        .limit(1)
        .single()

      const nextOrder = last ? last.display_order + 1 : 0
      const { error } = await supabase.from('post_products').insert({
        post_id: postId,
        link_id: linkId,
        display_order: nextOrder,
      })
      if (error && error.code !== '23505') throw error
    }
    router.refresh()
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>إضافة منتج</DialogTitle>
        </DialogHeader>

        <Tabs defaultValue="existing">
          <TabsList className="w-full mb-4">
            <TabsTrigger value="existing" className="flex-1">اختر من روابطي</TabsTrigger>
            <TabsTrigger value="new" className="flex-1">رابط جديد</TabsTrigger>
          </TabsList>

          <TabsContent value="existing">
            <PickExistingLinkTab creatorId={creatorId} onPick={insertLink} />
          </TabsContent>

          <TabsContent value="new">
            <CreateNewLinkTab creatorId={creatorId} onCreated={insertLink} />
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  )
}
