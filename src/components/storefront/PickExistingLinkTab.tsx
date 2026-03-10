'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Loader2, Search, ShoppingBag, Check } from 'lucide-react'
import { toast } from 'sonner'

interface AffiliateLink {
  id: string
  title: string | null
  image_url: string | null
  original_url: string
  link_code: string
}

interface Props {
  creatorId: string
  onPick: (linkId: string) => Promise<void>
}

export function PickExistingLinkTab({ creatorId, onPick }: Props) {
  const supabase = createClient()
  const [links, setLinks] = useState<AffiliateLink[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [adding, setAdding] = useState<string | null>(null)

  useEffect(() => {
    supabase
      .from('affiliate_links')
      .select('id, title, image_url, original_url, link_code')
      .eq('creator_id', creatorId)
      .order('created_at', { ascending: false })
      .then(({ data }) => {
        setLinks(data ?? [])
        setLoading(false)
      })
  }, [creatorId]) // eslint-disable-line react-hooks/exhaustive-deps

  const filtered = search
    ? links.filter((l) =>
        (l.title ?? '').toLowerCase().includes(search.toLowerCase()) ||
        l.original_url.toLowerCase().includes(search.toLowerCase())
      )
    : links

  async function handlePick(linkId: string) {
    setAdding(linkId)
    try {
      await onPick(linkId)
      toast.success('تمت إضافة المنتج')
    } catch {
      toast.error('حدث خطأ أثناء الإضافة')
    } finally {
      setAdding(null)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-8">
        <Loader2 className="h-5 w-5 animate-spin text-[#C8A97E]" />
      </div>
    )
  }

  return (
    <div className="space-y-3">
      <div className="relative">
        <Search className="absolute start-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#0D0D0D]/30" />
        <Input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="ابحث عن منتج..."
          className="ps-9 h-9 text-sm"
        />
      </div>

      {!filtered.length ? (
        <div className="text-center py-8 text-[#0D0D0D]/40">
          <ShoppingBag className="h-8 w-8 mx-auto mb-2 text-[#0D0D0D]/15" />
          <p className="text-sm">لا توجد روابط</p>
        </div>
      ) : (
        <div className="space-y-1.5 max-h-72 overflow-y-auto">
          {filtered.map((link) => (
            <div
              key={link.id}
              className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-[#FAF9F6] border border-transparent hover:border-[#0D0D0D]/8 transition-all"
            >
              <div className="w-10 h-10 rounded-lg overflow-hidden bg-[#0D0D0D]/6 shrink-0 flex items-center justify-center">
                {link.image_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={link.image_url} alt="" className="w-full h-full object-cover" />
                ) : (
                  <ShoppingBag className="h-4 w-4 text-[#0D0D0D]/20" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-[#0D0D0D] truncate">{link.title || 'منتج'}</p>
                <p className="text-xs text-[#0D0D0D]/35 truncate">{link.original_url}</p>
              </div>
              <Button
                size="sm"
                variant="outline"
                disabled={adding === link.id}
                onClick={() => handlePick(link.id)}
                className="shrink-0 h-7 text-xs"
              >
                {adding === link.id ? (
                  <Loader2 className="h-3 w-3 animate-spin" />
                ) : (
                  <Check className="h-3 w-3" />
                )}
                إضافة
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
