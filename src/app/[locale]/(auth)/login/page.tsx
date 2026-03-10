'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { Link, useRouter } from '@/lib/i18n/navigation'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { ShoppingBag, Loader2 } from 'lucide-react'
import { toast } from 'sonner'

export default function LoginPage() {
  const t = useTranslations('auth.login')
  const router = useRouter()
  const supabase = createClient()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)

    const { error } = await supabase.auth.signInWithPassword({ email, password })

    if (error) {
      toast.error(t('..') || 'Invalid email or password')
      setLoading(false)
      return
    }

    router.push('/dashboard')
  }

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-10 h-10 rounded-xl bg-[#0D0D0D] flex items-center justify-center">
              <ShoppingBag className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold text-[#0D0D0D]">ShopMena</span>
          </Link>
          <h1 className="text-2xl font-bold text-[#0D0D0D]">{t('title')}</h1>
          <p className="text-[#0D0D0D]/55 mt-1">{t('subtitle')}</p>
        </div>

        {/* Form card */}
        <div className="bg-white rounded-2xl border border-[#0D0D0D]/8 shadow-sm p-8">
          <form onSubmit={handleLogin} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="email">{t('email')}</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                className="h-11"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">{t('password')}</Label>
                <Link href="/forgot-password" className="text-sm text-[#C8A97E] hover:underline">
                  {t('forgotPassword')}
                </Link>
              </div>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="h-11"
              />
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full h-11 bg-[#0D0D0D] text-white hover:bg-[#C8A97E] hover:text-[#0D0D0D] font-semibold transition-all duration-300"
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : t('submit')}
            </Button>
          </form>

          <p className="text-center text-sm text-[#0D0D0D]/55 mt-6">
            {t('noAccount')}{' '}
            <Link href="/signup" className="text-[#0D0D0D] font-medium hover:text-[#C8A97E] transition-colors">
              {t('signup')}
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
