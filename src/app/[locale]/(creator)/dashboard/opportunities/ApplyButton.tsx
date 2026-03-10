'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { createClient } from '@/lib/supabase/client'
import { toast } from 'sonner'
import { Loader2 } from 'lucide-react'

interface ApplyButtonProps {
  programId: string
  creatorId: string
}

export function ApplyButton({ programId, creatorId }: ApplyButtonProps) {
  const [loading, setLoading] = useState(false)
  const [applied, setApplied] = useState(false)

  async function handleApply() {
    setLoading(true)
    const supabase = createClient()

    const { error } = await supabase.from('program_applications').insert({
      creator_id: creatorId,
      program_id: programId,
    })

    if (error) {
      toast.error('فشل تقديم الطلب')
    } else {
      toast.success('تم تقديم طلبك بنجاح!')
      setApplied(true)
    }
    setLoading(false)
  }

  if (applied) {
    return <Button disabled size="sm" variant="secondary">تم التقديم</Button>
  }

  return (
    <Button
      size="sm"
      onClick={handleApply}
      disabled={loading}
      className="bg-[#0D0D0D] text-white hover:bg-[#C8A97E] hover:text-[#0D0D0D] transition-all"
    >
      {loading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : 'تقدم بطلب'}
    </Button>
  )
}
