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

export default function BrandSignupPage() {
  const t = useTranslations('auth.brandSignup')
  const locale = useLocale()
  const router = useRouter()
  const supabase = createClient()

  const [form, setForm] = useState({
    brandName: '',
    email: '',
    password: '',
    website: '',
    country: '',
  })
  const [loading, setLoading] = useState(false)

  function update(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  async function handleSignup(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)

    const { data: authData, error } = await supabase.auth.signUp({
      email: form.email,
      password: form.password,
      options: {
        data: {
          role: 'brand',
          full_name: form.brandName,
          locale,
        },
      },
    })

    if (error || !authData.user) {
      toast.error(error?.message || 'حدث خطأ ما')
      setLoading(false)
      return
    }

    // Create brand profile
    await supabase.from('brand_profiles').insert({
      user_id: authData.user.id,
      brand_name: form.brandName,
      website: form.website || null,
      country_code: form.country || null,
    })

    toast.success('تم إنشاء حساب علامتك التجارية!')
    router.push('/brand/dashboard')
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
            <div className="space-y-2">
              <Label htmlFor="brandName">{t('brandName')}</Label>
              <Input id="brandName" value={form.brandName} onChange={(e) => update('brandName', e.target.value)} placeholder="Your Brand Name" required className="h-11" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">{t('email')}</Label>
              <Input id="email" type="email" value={form.email} onChange={(e) => update('email', e.target.value)} placeholder="brand@company.com" required className="h-11" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">{t('password')}</Label>
              <Input id="password" type="password" value={form.password} onChange={(e) => update('password', e.target.value)} placeholder="••••••••" required className="h-11" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="website">{t('website')}</Label>
              <Input id="website" type="url" value={form.website} onChange={(e) => update('website', e.target.value)} placeholder="https://yourbrand.com" className="h-11" />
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
