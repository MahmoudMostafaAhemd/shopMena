'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from '@/lib/i18n/navigation'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Loader2, Layers, Instagram, Youtube } from 'lucide-react'
import { toast } from 'sonner'
import type { SectionType } from '@/lib/supabase/types'

interface SectionOption {
  name: string
  type: SectionType
  icon: React.ReactNode
  description: string
  oneOnly?: boolean
}

const PREDEFINED: SectionOption[] = [
  { name: 'Shelves', type: 'shelves', icon: <Layers className="h-4 w-4" />, description: 'أرفف منظمة مع قوائم منتجات', oneOnly: true },
  { name: 'Instagram', type: 'social', icon: <Instagram className="h-4 w-4" />, description: 'منشورات Instagram' },
  { name: 'TikTok', type: 'social', icon: <span className="text-sm">♪</span>, description: 'مقاطع TikTok' },
  { name: 'YouTube', type: 'social', icon: <Youtube className="h-4 w-4" />, description: 'مقاطع YouTube' },
  { name: 'Fashion', type: 'social', icon: <span className="text-sm">👗</span>, description: 'إطلالات الموضة' },
]

interface Props {
  open: boolean
  onOpenChange: (open: boolean) => void
  creatorId: string
  nextOrder: number
  hasShelvesSection: boolean
}

export function AddSectionDialog({
  open,
  onOpenChange,
  creatorId,
  nextOrder,
  hasShelvesSection,
}: Props) {
  const supabase = createClient()
  const router = useRouter()
  const [selected, setSelected] = useState<SectionOption | null>(null)
  const [customName, setCustomName] = useState('')
  const [saving, setSaving] = useState(false)

  async function handleCreate() {
    const name = selected ? selected.name : customName.trim()
    const type: SectionType = selected ? selected.type : 'custom'
    if (!name) return

    if (type === 'shelves' && hasShelvesSection) {
      toast.error('لديك بالفعل قسم أرفف. يمكن إنشاء قسم أرفف واحد فقط.')
      return
    }

    setSaving(true)
    try {
      const { error } = await supabase.from('storefront_sections').insert({
        creator_id: creatorId,
        name,
        type,
        display_order: nextOrder,
      })
      if (error) throw error
      toast.success('تمت إضافة القسم')
      router.refresh()
      onOpenChange(false)
      setSelected(null)
      setCustomName('')
    } catch {
      toast.error('حدث خطأ أثناء الإنشاء')
    } finally {
      setSaving(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <DialogTitle>إضافة قسم جديد</DialogTitle>
        </DialogHeader>

        <div className="space-y-2">
          {PREDEFINED.map((opt) => {
            const disabled = opt.oneOnly && hasShelvesSection
            return (
              <button
                key={opt.name}
                disabled={disabled}
                onClick={() => { if (!disabled) setSelected(opt) }}
                className={`w-full flex items-center gap-3 p-3 rounded-xl border text-start transition-all ${
                  selected?.name === opt.name
                    ? 'border-[#C8A97E] bg-[#C8A97E]/8'
                    : disabled
                    ? 'border-[#0D0D0D]/6 opacity-40 cursor-not-allowed'
                    : 'border-[#0D0D0D]/8 hover:border-[#C8A97E]/40 hover:bg-[#FAF9F6]'
                }`}
              >
                <div className="w-8 h-8 rounded-lg bg-[#0D0D0D]/6 flex items-center justify-center shrink-0 text-[#0D0D0D]/60">
                  {opt.icon}
                </div>
                <div>
                  <p className="text-sm font-medium text-[#0D0D0D]">{opt.name}</p>
                  <p className="text-xs text-[#0D0D0D]/40">{opt.description}</p>
                </div>
              </button>
            )
          })}

          <div className="pt-1">
            <p className="text-xs text-[#0D0D0D]/40 mb-1.5">أو اكتب اسماً مخصصاً</p>
            <Input
              value={customName}
              onChange={(e) => { setCustomName(e.target.value); setSelected(null) }}
              placeholder="اسم القسم..."
              className="h-9 text-sm"
            />
          </div>
        </div>

        <Button
          onClick={handleCreate}
          disabled={saving || (!selected && !customName.trim())}
          className="w-full bg-[#0D0D0D] text-white hover:bg-[#C8A97E] hover:text-[#0D0D0D] transition-all"
        >
          {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin me-1.5" /> : null}
          إنشاء القسم
        </Button>
      </DialogContent>
    </Dialog>
  )
}
