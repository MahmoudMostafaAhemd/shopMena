'use client'

import { useRef, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from '@/lib/i18n/navigation'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { ImageUploadField } from './ImageUploadField'
import { Loader2, Sparkles } from 'lucide-react'
import { toast } from 'sonner'
import type { PostType } from '@/lib/supabase/types'

interface Props {
  open: boolean
  onOpenChange: (open: boolean) => void
  creatorId: string
  sectionId: string
  defaultType: PostType
  nextOrder: number
}

const TYPE_LABEL: Record<PostType, string> = {
  instagram: 'Instagram',
  tiktok: 'TikTok',
  youtube: 'YouTube',
  manual: 'منشور يدوي',
}

export function AddPostDialog({
  open,
  onOpenChange,
  creatorId,
  sectionId,
  defaultType,
  nextOrder,
}: Props) {
  const supabase = createClient()
  const router = useRouter()
  const [sourceUrl, setSourceUrl] = useState('')
  const [imageUrl, setImageUrl] = useState('')
  const [fetchingMeta, setFetchingMeta] = useState(false)
  const [saving, setSaving] = useState(false)
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const isSocial = defaultType !== 'manual'

  async function fetchThumbnail(url: string) {
    if (!url || !url.startsWith('http')) return
    setFetchingMeta(true)
    try {
      const res = await fetch(`/api/meta?url=${encodeURIComponent(url)}`)
      if (!res.ok) return
      const data = await res.json()
      if (data.image && !imageUrl) setImageUrl(data.image)
    } catch (err) {
      console.warn('[meta]', err)
    } finally {
      setFetchingMeta(false)
    }
  }

  function handleUrlChange(value: string) {
    setSourceUrl(value)
    if (debounceRef.current) clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => fetchThumbnail(value), 900)
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault()
    if (isSocial && !sourceUrl) return
    if (!isSocial && !imageUrl) return
    setSaving(true)
    try {
      const { error } = await supabase.from('posts').insert({
        creator_id: creatorId,
        section_id: sectionId,
        type: defaultType,
        source_url: sourceUrl || null,
        image_url: imageUrl || null,
        display_order: nextOrder,
      })
      if (error) throw error
      toast.success('تمت إضافة المنشور')
      router.refresh()
      onOpenChange(false)
      setSourceUrl('')
      setImageUrl('')
    } catch {
      toast.error('حدث خطأ أثناء الحفظ')
    } finally {
      setSaving(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>إضافة منشور — {TYPE_LABEL[defaultType]}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSave} className="space-y-4">
          {isSocial && (
            <div className="space-y-1.5">
              <Label htmlFor="apd-url">رابط المنشور *</Label>
              <div className="relative">
                <Input
                  id="apd-url"
                  type="url"
                  value={sourceUrl}
                  onChange={(e) => handleUrlChange(e.target.value)}
                  placeholder={`https://${defaultType}.com/...`}
                  required
                  className="h-10 pe-9"
                />
                {fetchingMeta && (
                  <div className="absolute end-2.5 top-1/2 -translate-y-1/2">
                    <Loader2 className="h-3.5 w-3.5 animate-spin text-[#C8A97E]" />
                  </div>
                )}
                {!fetchingMeta && imageUrl && (
                  <div className="absolute end-2.5 top-1/2 -translate-y-1/2">
                    <Sparkles className="h-3.5 w-3.5 text-[#C8A97E]" />
                  </div>
                )}
              </div>
              {fetchingMeta && (
                <p className="text-[10px] text-[#0D0D0D]/40">جارٍ جلب الصورة المصغرة...</p>
              )}
            </div>
          )}

          <div className="space-y-1.5">
            <Label>صورة المنشور {isSocial ? '(اختياري)' : '*'}</Label>
            <ImageUploadField value={imageUrl} onChange={setImageUrl} />
          </div>

          <Button
            type="submit"
            disabled={saving || (isSocial ? !sourceUrl : !imageUrl)}
            className="w-full h-10 bg-[#0D0D0D] text-white hover:bg-[#C8A97E] hover:text-[#0D0D0D] transition-all"
          >
            {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin me-1.5" /> : null}
            {saving ? 'جارٍ الحفظ...' : 'إضافة المنشور'}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
