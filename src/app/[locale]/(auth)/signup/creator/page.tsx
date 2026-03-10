'use client'

import { useState } from 'react'
import { useTranslations, useLocale } from 'next-intl'
import { Link, useRouter } from '@/lib/i18n/navigation'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { ShoppingBag, Loader2 } from 'lucide-react'
import { MENA_COUNTRIES } from '@/config/countries'
import { toast } from 'sonner'

export default function CreatorSignupPage() {
  const t = useTranslations('auth.creatorSignup')
  const locale = useLocale()
  const router = useRouter()
  const supabase = createClient()

  const [form, setForm] = useState({
    fullName: '',
    fullNameAr: '',
    email: '',
    password: '',
    handle: '',
    country: '',
  })
  const [loading, setLoading] = useState(false)

  function update(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  async function handleSignup(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)

    if (form.password.length < 8) {
      toast.error('كلمة المرور يجب أن تكون 8 أحرف على الأقل')
      setLoading(false)
      return
    }

    const handle = form.handle.replace('@', '').toLowerCase().trim()

    // Check handle availability
    const { data: existingHandle } = await supabase
      .from('creator_profiles')
      .select('id')
      .eq('handle', handle)
      .single()

    if (existingHandle) {
      toast.error('اسم المستخدم محجوز، جرب اسماً آخر')
      setLoading(false)
      return
    }

    const { data: authData, error } = await supabase.auth.signUp({
      email: form.email,
      password: form.password,
      options: {
        data: {
          role: 'creator',
          full_name: form.fullName,
          locale,
        },
      },
    })

    if (error || !authData.user) {
      toast.error(error?.message || 'حدث خطأ ما')
      setLoading(false)
      return
    }

    // If no session (email confirmation required), inform the user
    if (!authData.session) {
      toast.success('تم إنشاء حسابك! يرجى تأكيد بريدك الإلكتروني ثم تسجيل الدخول.')
      setLoading(false)
      return
    }

    // Create creator profile
    const { error: profileError } = await supabase.from('creator_profiles').insert({
      user_id: authData.user.id,
      handle,
      bio: '',
    })

    if (profileError) {
      // Profile creation failed — user can complete it from settings after login
      console.error('creator_profiles insert failed:', profileError.message)
    }

    // Update profile with full names and country
    await supabase.from('profiles').update({
      full_name: form.fullName,
      full_name_ar: form.fullNameAr,
      country_code: form.country,
    }).eq('id', authData.user.id)

    toast.success('تم إنشاء حسابك! مرحباً بك في شوب مينا 🎉')
    router.push('/dashboard')
  }

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-10 h-10 rounded-xl bg-[#0D0D0D] flex items-center justify-center">
              <ShoppingBag className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold text-[#0D0D0D]">ShopMena</span>
          </Link>
          <h1 className="text-2xl font-bold text-[#0D0D0D]">{t('title')}</h1>
        </div>

        <div className="bg-white rounded-2xl border border-[#0D0D0D]/8 shadow-sm p-8">
          <form onSubmit={handleSignup} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label htmlFor="fullName">{t('fullName')}</Label>
                <Input id="fullName" value={form.fullName} onChange={(e) => update('fullName', e.target.value)} placeholder="Sarah Ahmed" required className="h-11" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="fullNameAr">{t('fullNameAr')}</Label>
                <Input id="fullNameAr" value={form.fullNameAr} onChange={(e) => update('fullNameAr', e.target.value)} placeholder="سارة أحمد" dir="rtl" className="h-11" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="handle">{t('handle')}</Label>
              <div className="relative">
                <span className="absolute start-3 top-1/2 -translate-y-1/2 text-[#0D0D0D]/40 text-sm">@</span>
                <Input
                  id="handle"
                  value={form.handle}
                  onChange={(e) => update('handle', e.target.value)}
                  placeholder="yourhandle"
                  required
                  className="h-11 ps-8"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">{t('email')}</Label>
              <Input id="email" type="email" value={form.email} onChange={(e) => update('email', e.target.value)} placeholder="you@example.com" required className="h-11" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">{t('password')}</Label>
              <Input id="password" type="password" value={form.password} onChange={(e) => update('password', e.target.value)} placeholder="••••••••" required className="h-11" />
            </div>

            <div className="space-y-2">
              <Label>{t('country')}</Label>
              <Select value={form.country} onValueChange={(v) => update('country', v)}>
                <SelectTrigger className="h-11">
                  <SelectValue placeholder="اختر دولتك" />
                </SelectTrigger>
                <SelectContent>
                  {MENA_COUNTRIES.map((c) => (
                    <SelectItem key={c.code} value={c.code}>
                      {c.flag} {locale === 'ar' ? c.nameAr : c.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full h-11 bg-[#0D0D0D] text-white hover:bg-[#C8A97E] hover:text-[#0D0D0D] font-semibold transition-all duration-300 mt-2"
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : t('submit')}
            </Button>
          </form>

          <p className="text-center text-sm text-[#0D0D0D]/55 mt-5">
            {t('hasAccount')}{' '}
            <Link href="/login" className="text-[#0D0D0D] font-medium hover:text-[#C8A97E] transition-colors">
              {t('login')}
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
