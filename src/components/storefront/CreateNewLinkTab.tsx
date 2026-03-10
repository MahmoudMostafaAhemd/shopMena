'use client'

import { useRef, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { generateLinkCode } from '@/lib/affiliate/link-generator'
import { Loader2, Sparkles, ImageOff } from 'lucide-react'
import { toast } from 'sonner'

interface Props {
  creatorId: string
  onCreated: (linkId: string) => Promise<void>
}

export function CreateNewLinkTab({ creatorId, onCreated }: Props) {
  const supabase = createClient()
  const [form, setForm] = useState({ url: '', title: '', imageUrl: '' })
  const [fetchingMeta, setFetchingMeta] = useState(false)
  const [creating, setCreating] = useState(false)
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  function update(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  async function fetchMetadata(url: string) {
    if (!url || !url.startsWith('http')) return
    setFetchingMeta(true)
    try {
      const res = await fetch(`/api/meta?url=${encodeURIComponent(url)}`)
      if (!res.ok) return
      const data = await res.json()
      setForm((prev) => ({
        ...prev,
        title: prev.title || data.title || '',
        imageUrl: prev.imageUrl || data.image || '',
      }))
    } catch (err) {
      console.warn('[meta]', err)
    } finally {
      setFetchingMeta(false)
    }
  }

  function handleUrlChange(value: string) {
    update('url', value)
    if (debounceRef.current) clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => fetchMetadata(value), 900)
  }

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault()
    if (!form.url) return
    setCreating(true)
    try {
      const linkCode = generateLinkCode()
      const { data: newLink, error } = await supabase
        .from('affiliate_links')
        .insert({
          creator_id: creatorId,
          link_code: linkCode,
          original_url: form.url,
          title: form.title || null,
          image_url: form.imageUrl || null,
          geo_rules: [],
        })
        .select('id')
        .single()

      if (error || !newLink) throw new Error(error?.message ?? 'failed')

      await onCreated(newLink.id)
      toast.success('تم إنشاء الرابط وإضافة المنتج')
      setForm({ url: '', title: '', imageUrl: '' })
    } catch {
      toast.error('حدث خطأ أثناء الإنشاء')
    } finally {
      setCreating(false)
    }
  }

  return (
    <form onSubmit={handleCreate} className="space-y-4">
      <div className="space-y-1.5">
        <Label htmlFor="cnl-url" className="text-sm">رابط المنتج *</Label>
        <div className="relative">
          <Input
            id="cnl-url"
            type="url"
            value={form.url}
            onChange={(e) => handleUrlChange(e.target.value)}
            placeholder="https://example.com/product"
            required
            className="h-9 text-sm pe-9"
          />
          {fetchingMeta && (
            <div className="absolute end-2.5 top-1/2 -translate-y-1/2">
              <Loader2 className="h-3.5 w-3.5 animate-spin text-[#C8A97E]" />
            </div>
          )}
          {!fetchingMeta && form.title && (
            <div className="absolute end-2.5 top-1/2 -translate-y-1/2">
              <Sparkles className="h-3.5 w-3.5 text-[#C8A97E]" />
            </div>
          )}
        </div>
      </div>

      {(form.imageUrl || form.title) && (
        <div className="flex gap-3 p-2.5 bg-[#FAF9F6] rounded-xl border border-[#0D0D0D]/8">
          <div className="w-12 h-12 rounded-lg overflow-hidden bg-[#0D0D0D]/8 shrink-0 flex items-center justify-center">
            {form.imageUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={form.imageUrl} alt="" className="w-full h-full object-cover" />
            ) : (
              <ImageOff className="h-4 w-4 text-[#0D0D0D]/20" />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[10px] text-[#C8A97E] font-semibold uppercase tracking-wide mb-0.5">تم جلب البيانات</p>
            <p className="text-sm text-[#0D0D0D] font-medium line-clamp-2">{form.title}</p>
          </div>
        </div>
      )}

      <div className="space-y-1.5">
        <Label htmlFor="cnl-title" className="text-sm">عنوان المنتج (اختياري)</Label>
        <Input
          id="cnl-title"
          value={form.title}
          onChange={(e) => update('title', e.target.value)}
          placeholder="اسم المنتج"
          className="h-9 text-sm"
        />
      </div>

      <Button
        type="submit"
        disabled={creating || fetchingMeta || !form.url}
        className="w-full h-9 text-sm bg-[#0D0D0D] text-white hover:bg-[#C8A97E] hover:text-[#0D0D0D] transition-all"
      >
        {creating ? <Loader2 className="h-3.5 w-3.5 animate-spin me-1.5" /> : null}
        {creating ? 'جارٍ الإنشاء...' : 'إنشاء وإضافة'}
      </Button>
    </form>
  )
}
