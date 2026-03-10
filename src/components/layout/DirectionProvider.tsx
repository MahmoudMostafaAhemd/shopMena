'use client'

import { useEffect } from 'react'

interface DirectionProviderProps {
  children: React.ReactNode
  locale: string
  fontVars: string
}

export function DirectionProvider({ children, locale, fontVars }: DirectionProviderProps) {
  const dir = locale === 'ar' ? 'rtl' : 'ltr'

  useEffect(() => {
    document.documentElement.dir = dir
    document.documentElement.lang = locale
    document.documentElement.className = fontVars
    document.body.className = 'min-h-screen bg-background font-sans antialiased'
  }, [dir, locale, fontVars])

  return <div dir={dir}>{children}</div>
}
