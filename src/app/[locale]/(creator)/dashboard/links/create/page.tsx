'use client'

import { useState, useRef } from 'react'
import { useRouter } from '@/lib/i18n/navigation'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { GeoRulesEditor } from '@/components/links/GeoRulesEditor'
import { CopyButton } from '@/components/shared/CopyButton'
import { generateLinkCode, buildAffiliateUrl } from '@/lib/affiliate/link-generator'
import { toast } from 'sonner'
import { Loader2, CheckCircle2, Sparkles, ImageOff } from 'lucide-react'
import type { GeoRule } from '@/lib/geo/store-map'

export default function CreateLinkPage() {
  const router = useRouter()
  const supabase = createClient()

  const [form, setForm] = useState({ url: '', title: '', imageUrl: '' })
  const [geoRules, setGeoRules] = useState<GeoRule[]>([])
  const [loading, setLoading] = useState(false)
  const [fetchingMeta, setFetchingMeta] = useState(false)
  const [createdLink, setCreatedLink] = useState<string | null>(null)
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
      console.warn('[meta] client fetch error:', err)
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
    setLoading(true)

    const { data: { user } } = await supabase.auth.getUser()
    if (!user) { router.push('/login'); return }

    const { data: cp } = await supabase
      .from('creator_profiles')
      .select('id')
      .eq('user_id', user.id)
      .single()

    if (!cp) { toast.error('لم يتم العثور على الملف الشخصي'); setLoading(false); return }

    const linkCode = generateLinkCode()

    const { data: newLink, error } = await supabase.from('affiliate_links').insert({
      creator_id: cp.id,
      link_code: linkCode,
      original_url: form.url,
      title: form.title || null,
      image_url: form.imageUrl || null,
      geo_rules: geoRules,
    }).select('id').single()

    if (error || !newLink) {
      toast.error('حدث خطأ أثناء إنشاء الرابط')
      setLoading(false)
      return
    }

    setCreatedLink(buildAffiliateUrl(linkCode))
    toast.success('تم إنشاء رابط العمولة بنجاح!')
    setLoading(false)
  }

  if (createdLink) {
    return (
      <div className="max-w-lg mx-auto text-center py-12 space-y-6">
        <div className="w-16 h-16 rounded-2xl bg-green-50 flex items-center justify-center mx-auto">
          <CheckCircle2 className="h-8 w-8 text-green-600" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-[#0D0D0D] mb-2">تم إنشاء الرابط!</h2>
          <p className="text-[#0D0D0D]/50 text-sm">شارك هذا الرابط مع متابعيك</p>
        </div>
        <div className="bg-white rounded-xl border border-[#0D0D0D]/8 p-4 flex items-center gap-3">
          <span className="flex-1 text-sm font-mono text-[#0D0D0D] truncate">{createdLink}</span>
          <CopyButton text={createdLink} />
        </div>
        <div className="flex gap-3 justify-center">
          <Button variant="outline" onClick={() => { setCreatedLink(null); setForm({ url: '', title: '', imageUrl: '' }); setGeoRules([]) }}>
            إنشاء رابط آخر
          </Button>
          <Button onClick={() => router.push('/dashboard/links')} className="bg-[#0D0D0D] text-white hover:bg-[#C8A97E] hover:text-[#0D0D0D] transition-all">
            عرض جميع الروابط
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#0D0D0D]">إنشاء رابط عمولة</h1>
        <p className="text-[#0D0D0D]/50 text-sm mt-1">أضف رابط المنتج واحصل على رابط عمولة خاص بك</p>
      </div>

      <div className="bg-white rounded-2xl border border-[#0D0D0D]/8 p-6">
        <form onSubmit={handleCreate} className="space-y-5">

          {/* URL input */}
          <div className="space-y-2">
            <Label htmlFor="url">رابط المنتج *</Label>
            <div className="relative">
              <Input
                id="url"
                type="url"
                value={form.url}
                onChange={(e) => handleUrlChange(e.target.value)}
                placeholder="https://example.com/product"
                required
                className="h-11 pe-10"
              />
              {fetchingMeta && (
                <div className="absolute end-3 top-1/2 -translate-y-1/2">
                  <Loader2 className="h-4 w-4 animate-spin text-[#C8A97E]" />
                </div>
              )}
              {!fetchingMeta && form.title && (
                <div className="absolute end-3 top-1/2 -translate-y-1/2">
                  <Sparkles className="h-4 w-4 text-[#C8A97E]" />
                </div>
              )}
            </div>
            {fetchingMeta && (
              <p className="text-[10px] text-[#0D0D0D]/40">جارٍ جلب بيانات المنتج...</p>
            )}
          </div>

          {/* Image preview + title side by side when metadata loaded */}
          {(form.imageUrl || form.title) && (
            <div className="flex gap-3 p-3 bg-[#FAF9F6] rounded-xl border border-[#0D0D0D]/8">
              <div className="w-14 h-14 rounded-lg overflow-hidden bg-[#0D0D0D]/8 shrink-0 flex items-center justify-center">
                {form.imageUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={form.imageUrl} alt="" className="w-full h-full object-cover" onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }} />
                ) : (
                  <ImageOff className="h-5 w-5 text-[#0D0D0D]/20" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[10px] text-[#C8A97E] font-semibold uppercase tracking-wide mb-0.5">تم جلب البيانات تلقائياً</p>
                <p className="text-sm text-[#0D0D0D] font-medium leading-snug line-clamp-2">{form.title}</p>
              </div>
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="title">عنوان المنتج (اختياري)</Label>
            <Input
              id="title"
              value={form.title}
              onChange={(e) => update('title', e.target.value)}
              placeholder="اسم المنتج"
              className="h-11"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="imageUrl">رابط صورة المنتج (اختياري)</Label>
            <Input
              id="imageUrl"
              type="url"
              value={form.imageUrl}
              onChange={(e) => update('imageUrl', e.target.value)}
              placeholder="https://example.com/image.jpg"
              className="h-11"
            />
          </div>

          <div className="space-y-2">
            <Label>قواعد التوجيه الجغرافي (اختياري)</Label>
            <p className="text-xs text-[#0D0D0D]/45">وجّه زوار دول محددة إلى روابط مختلفة</p>
            <GeoRulesEditor value={geoRules} onChange={setGeoRules} />
          </div>

          <Button
            type="submit"
            disabled={loading || fetchingMeta}
            className="w-full h-11 bg-[#0D0D0D] text-white hover:bg-[#C8A97E] hover:text-[#0D0D0D] font-semibold transition-all duration-300"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'إنشاء الرابط'}
          </Button>
        </form>
      </div>
    </div>
  )
}
