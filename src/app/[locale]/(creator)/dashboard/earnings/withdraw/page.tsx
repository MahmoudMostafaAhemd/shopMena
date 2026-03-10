'use client'

import { useState } from 'react'
import { useRouter } from '@/lib/i18n/navigation'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { PAYMENT_METHODS } from '@/config/payment-methods'
import { toast } from 'sonner'
import { Loader2, ArrowLeft } from 'lucide-react'
import type { PayoutMethod } from '@/lib/supabase/types'

export default function WithdrawPage() {
  const router = useRouter()
  const supabase = createClient()

  const [method, setMethod] = useState<PayoutMethod | ''>('')
  const [amount, setAmount] = useState('')
  const [methodDetails, setMethodDetails] = useState('')
  const [loading, setLoading] = useState(false)

  const selectedMethod = PAYMENT_METHODS.find((m) => m.id === method)

  async function handleWithdraw(e: React.FormEvent) {
    e.preventDefault()
    if (!method) return

    setLoading(true)

    const { data: { user } } = await supabase.auth.getUser()
    if (!user) { router.push('/login'); return }

    const { data: cp } = await supabase
      .from('creator_profiles')
      .select('id')
      .eq('user_id', user.id)
      .single()

    if (!cp) { toast.error('لم يتم العثور على الملف الشخصي'); setLoading(false); return }

    const { error } = await supabase.from('payout_requests').insert({
      creator_id: cp.id,
      amount: parseFloat(amount),
      currency: selectedMethod?.currency ?? 'USD',
      method: method as PayoutMethod,
      method_details: { details: methodDetails },
    })

    if (error) {
      toast.error('فشل إرسال طلب السحب')
    } else {
      toast.success('تم تقديم طلب السحب بنجاح!')
      router.push('/dashboard/earnings')
    }
    setLoading(false)
  }

  return (
    <div className="max-w-lg space-y-6">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-[#0D0D0D]">سحب الأرباح</h1>
          <p className="text-[#0D0D0D]/50 text-sm">اختر طريقة الدفع وأدخل المبلغ</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-[#0D0D0D]/8 p-6">
        <form onSubmit={handleWithdraw} className="space-y-5">
          <div className="space-y-2">
            <Label>طريقة الدفع</Label>
            <Select value={method} onValueChange={(v) => setMethod(v as PayoutMethod)}>
              <SelectTrigger className="h-11">
                <SelectValue placeholder="اختر طريقة الدفع" />
              </SelectTrigger>
              <SelectContent>
                {PAYMENT_METHODS.map((pm) => (
                  <SelectItem key={pm.id} value={pm.id}>
                    <span className="font-medium">{pm.nameAr}</span>
                    <span className="text-[#0D0D0D]/45 text-xs ms-2">{pm.descriptionAr}</span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {selectedMethod && (
            <div className="rounded-xl bg-[#C8A97E]/10 border border-[#C8A97E]/20 p-4 text-sm text-[#0D0D0D]/70">
              <p>الحد الأدنى: <span className="font-semibold">{selectedMethod.min_payout} {selectedMethod.currency}</span></p>
              <p className="mt-1">{selectedMethod.descriptionAr}</p>
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="amount">المبلغ ({selectedMethod?.currency ?? 'USD'})</Label>
            <Input
              id="amount"
              type="number"
              min={selectedMethod?.min_payout ?? 20}
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              required
              className="h-11"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="details">تفاصيل الحساب</Label>
            <Input
              id="details"
              value={methodDetails}
              onChange={(e) => setMethodDetails(e.target.value)}
              placeholder={
                method === 'fawry' ? 'رقم الهاتف' :
                method === 'stc_pay' ? 'رقم الهاتف' :
                method === 'payoneer' ? 'البريد الإلكتروني' :
                'IBAN أو رقم الحساب'
              }
              required
              className="h-11"
            />
          </div>

          <Button
            type="submit"
            disabled={loading || !method}
            className="w-full h-11 bg-[#0D0D0D] text-white hover:bg-[#C8A97E] hover:text-[#0D0D0D] font-semibold transition-all duration-300"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'تقديم طلب السحب'}
          </Button>
        </form>
      </div>
    </div>
  )
}
