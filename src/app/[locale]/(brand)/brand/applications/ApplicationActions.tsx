'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { createClient } from '@/lib/supabase/client'
import { toast } from 'sonner'
import { Loader2, Check, X } from 'lucide-react'
import { useRouter } from '@/lib/i18n/navigation'

interface ApplicationActionsProps {
  applicationId: string
  programId: string
  creatorId: string
}

export function ApplicationActions({ applicationId, programId, creatorId }: ApplicationActionsProps) {
  const [loading, setLoading] = useState<'approve' | 'reject' | null>(null)
  const [done, setDone] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  async function handleAction(action: 'approve' | 'reject') {
    setLoading(action)

    const newStatus = action === 'approve' ? 'approved' : 'rejected'

    const { error } = await supabase
      .from('program_applications')
      .update({ status: newStatus })
      .eq('id', applicationId)

    if (error) {
      toast.error('فشل تحديث الطلب')
      setLoading(null)
      return
    }

    // If approved, add creator to approved_creators array
    if (action === 'approve') {
      await supabase.rpc('increment_link_clicks', { p_link_id: programId }).then()
      // Simpler: fetch current array and update
      const { data: prog } = await supabase
        .from('affiliate_programs')
        .select('approved_creators')
        .eq('id', programId)
        .single()

      const current = prog?.approved_creators ?? []
      await supabase
        .from('affiliate_programs')
        .update({ approved_creators: [...current, creatorId] })
        .eq('id', programId)
    }

    toast.success(action === 'approve' ? 'تمت الموافقة على الطلب!' : 'تم رفض الطلب')
    setDone(true)
    router.refresh()
  }

  if (done) return null

  return (
    <div className="flex items-center gap-2">
      <Button
        size="sm"
        variant="outline"
        onClick={() => handleAction('reject')}
        disabled={!!loading}
        className="border-red-200 text-red-600 hover:bg-red-50 h-8 px-3"
      >
        {loading === 'reject' ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <X className="h-3.5 w-3.5" />}
      </Button>
      <Button
        size="sm"
        onClick={() => handleAction('approve')}
        disabled={!!loading}
        className="bg-green-600 text-white hover:bg-green-700 h-8 px-3"
      >
        {loading === 'approve' ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Check className="h-3.5 w-3.5" />}
        قبول
      </Button>
    </div>
  )
}
