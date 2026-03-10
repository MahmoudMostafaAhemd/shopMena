'use client'

import { useRef, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from '@/lib/i18n/navigation'
import { Input } from '@/components/ui/input'
import { Loader2, Plus } from 'lucide-react'
import { toast } from 'sonner'

interface Props {
  creatorId: string
  sectionId: string
  nextOrder: number
}

export function CreateShelfInput({ creatorId, sectionId, nextOrder }: Props) {
  const supabase = createClient()
  const router = useRouter()
  const [editing, setEditing] = useState(false)
  const [name, setName] = useState('')
  const [loading, setLoading] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  function openEdit() {
    setEditing(true)
    setTimeout(() => inputRef.current?.focus(), 50)
  }

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault()
    const trimmed = name.trim()
    if (!trimmed) { setEditing(false); return }
    setLoading(true)
    try {
      const { error } = await supabase.from('shelves').insert({
        creator_id: creatorId,
        section_id: sectionId,
        name: trimmed,
        display_order: nextOrder,
      })
      if (error) throw error
      setName('')
      setEditing(false)
      router.refresh()
      toast.success('تم إنشاء الرف')
    } catch {
      toast.error('حدث خطأ أثناء إنشاء الرف')
    } finally {
      setLoading(false)
    }
  }

  if (editing) {
    return (
      <form onSubmit={handleCreate} className="flex items-center gap-2 py-2">
        <Input
          ref={inputRef}
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => e.key === 'Escape' && setEditing(false)}
          onBlur={() => { if (!name.trim()) setEditing(false) }}
          placeholder="اسم الرف..."
          className="h-9 text-sm flex-1"
          disabled={loading}
        />
        <button
          type="submit"
          disabled={loading || !name.trim()}
          className="h-9 px-4 rounded-lg bg-[#0D0D0D] text-white text-sm font-semibold hover:bg-[#C8A97E] hover:text-[#0D0D0D] transition-all disabled:opacity-40 shrink-0"
        >
          {loading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : 'إضافة'}
        </button>
      </form>
    )
  }

  return (
    <button
      onClick={openEdit}
      className="w-full border-2 border-dashed border-[#0D0D0D]/12 rounded-2xl py-8 flex flex-col items-center justify-center gap-2 hover:border-[#0D0D0D]/25 hover:bg-[#0D0D0D]/2 transition-all group"
    >
      <div className="w-9 h-9 rounded-full border-2 border-dashed border-[#0D0D0D]/20 group-hover:border-[#0D0D0D]/35 flex items-center justify-center transition-colors">
        <Plus className="h-4 w-4 text-[#0D0D0D]/30 group-hover:text-[#0D0D0D]/50 transition-colors" />
      </div>
      <span className="text-sm font-medium text-[#0D0D0D]/35 group-hover:text-[#0D0D0D]/55 transition-colors">
        رف جديد
      </span>
    </button>
  )
}
