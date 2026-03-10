'use client'

import { useState } from 'react'
import { useRouter } from '@/lib/i18n/navigation'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { toast } from 'sonner'
import { Loader2, ArrowLeft } from 'lucide-react'

export default function CreateProgramPage() {
  const router = useRouter()
  const supabase = createClient()

  const [form, setForm] = useState({
    name: '',
    nameAr: '',
    description: '',
    descriptionAr: '',
    commissionRate: '',
    cookieDays: '30',
  })
  const [loading, setLoading] = useState(false)

  function update(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)

    const { data: { user } } = await supabase.auth.getUser()
    if (!user) { router.push('/login'); return }

    const { data: bp } = await supabase
      .from('brand_profiles')
      .select('id')
      .eq('user_id', user.id)
      .single()

    if (!bp) { toast.error('لم يتم العثور على ملف العلامة التجارية'); setLoading(false); return }

    const { error } = await supabase.from('affiliate_programs').insert({
      brand_id: bp.id,
      name: form.name,
      name_ar: form.nameAr || null,
      description: form.description || null,
      description_ar: form.descriptionAr || null,
      commission_rate: parseFloat(form.commissionRate),
      cookie_days: parseInt(form.cookieDays),
    })

    if (error) {
      toast.error('فشل إنشاء البرنامج')
    } else {
      toast.success('تم إنشاء البرنامج بنجاح!')
      router.push('/brand/programs')
    }
    setLoading(false)
  }

  return (
    <div className="max-w-xl space-y-6">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-[#0D0D0D]">إنشاء برنامج عمولة</h1>
          <p className="text-[#0D0D0D]/50 text-sm">حدد شروط برنامج العمولة للمبدعين</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-[#0D0D0D]/8 p-6">
        <form onSubmit={handleCreate} className="space-y-5">
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label>اسم البرنامج</Label>
              <Input value={form.name} onChange={(e) => update('name', e.target.value)} placeholder="Summer Collection" required className="h-10" />
            </div>
            <div className="space-y-2">
              <Label>الاسم بالعربية</Label>
              <Input value={form.nameAr} onChange={(e) => update('nameAr', e.target.value)} placeholder="مجموعة الصيف" dir="rtl" className="h-10" />
            </div>
          </div>

          <div className="space-y-2">
            <Label>الوصف (إنجليزي)</Label>
            <Textarea value={form.description} onChange={(e) => update('description', e.target.value)} placeholder="Program description..." rows={3} />
          </div>

          <div className="space-y-2">
            <Label>الوصف (عربي)</Label>
            <Textarea value={form.descriptionAr} onChange={(e) => update('descriptionAr', e.target.value)} placeholder="وصف البرنامج..." dir="rtl" rows={3} />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label>نسبة العمولة (%)</Label>
              <Input
                type="number"
                min="1"
                max="50"
                step="0.5"
                value={form.commissionRate}
                onChange={(e) => update('commissionRate', e.target.value)}
                placeholder="15"
                required
                className="h-10"
              />
            </div>
            <div className="space-y-2">
              <Label>مدة الكوكيز (أيام)</Label>
              <Input
                type="number"
                min="1"
                max="90"
                value={form.cookieDays}
                onChange={(e) => update('cookieDays', e.target.value)}
                required
                className="h-10"
              />
            </div>
          </div>

          <Button
            type="submit"
            disabled={loading}
            className="w-full h-11 bg-[#0D0D0D] text-white hover:bg-[#C8A97E] hover:text-[#0D0D0D] font-semibold transition-all"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'إنشاء البرنامج'}
          </Button>
        </form>
      </div>
    </div>
  )
}
