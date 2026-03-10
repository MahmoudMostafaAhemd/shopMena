'use client'

import { useTranslations } from 'next-intl'
import { Link } from '@/lib/i18n/navigation'
import { Button } from '@/components/ui/button'
import { ShoppingBag, Sparkles, Building2, ArrowRight } from 'lucide-react'

export default function SignupPage() {
  const t = useTranslations('auth.signup')

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex items-center justify-center p-4">
      <div className="w-full max-w-lg">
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

        {/* Role cards */}
        <div className="grid sm:grid-cols-2 gap-4">
          {/* Creator */}
          <Link href="/signup/creator" className="block group">
            <div className="bg-white rounded-2xl border border-[#0D0D0D]/8 hover:border-[#C8A97E]/50 hover:shadow-lg p-6 transition-all duration-300 h-full">
              <div className="w-12 h-12 rounded-xl bg-[#C8A97E]/15 flex items-center justify-center mb-4 group-hover:bg-[#C8A97E]/25 transition-colors">
                <Sparkles className="h-5 w-5 text-[#C8A97E]" />
              </div>
              <h3 className="text-lg font-semibold text-[#0D0D0D] mb-2">
                {t('creator.title')}
              </h3>
              <p className="text-sm text-[#0D0D0D]/55 leading-relaxed mb-4">
                {t('creator.description')}
              </p>
              <div className="flex items-center text-sm font-medium text-[#0D0D0D] group-hover:text-[#C8A97E] transition-colors">
                <span>ابدأ</span>
                <ArrowRight className="ms-1 h-4 w-4 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform" />
              </div>
            </div>
          </Link>

          {/* Brand */}
          <Link href="/signup/brand" className="block group">
            <div className="bg-white rounded-2xl border border-[#0D0D0D]/8 hover:border-[#0D0D0D]/30 hover:shadow-lg p-6 transition-all duration-300 h-full">
              <div className="w-12 h-12 rounded-xl bg-[#0D0D0D]/8 flex items-center justify-center mb-4 group-hover:bg-[#0D0D0D]/12 transition-colors">
                <Building2 className="h-5 w-5 text-[#0D0D0D]" />
              </div>
              <h3 className="text-lg font-semibold text-[#0D0D0D] mb-2">
                {t('brand.title')}
              </h3>
              <p className="text-sm text-[#0D0D0D]/55 leading-relaxed mb-4">
                {t('brand.description')}
              </p>
              <div className="flex items-center text-sm font-medium text-[#0D0D0D] group-hover:text-[#0D0D0D]/70 transition-colors">
                <span>ابدأ</span>
                <ArrowRight className="ms-1 h-4 w-4 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform" />
              </div>
            </div>
          </Link>
        </div>

        <p className="text-center text-sm text-[#0D0D0D]/55 mt-6">
          لديك حساب بالفعل؟{' '}
          <Link href="/login" className="text-[#0D0D0D] font-medium hover:text-[#C8A97E] transition-colors">
            سجل الدخول
          </Link>
        </p>
      </div>
    </div>
  )
}
