'use client'

import { useLocale } from 'next-intl'

export function useRTL() {
  const locale = useLocale()
  return locale === 'ar'
}
