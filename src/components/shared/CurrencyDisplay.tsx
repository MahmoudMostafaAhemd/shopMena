'use client'

import { useLocale } from 'next-intl'
import { formatCurrency } from '@/lib/utils'
import { cn } from '@/lib/utils'

interface CurrencyDisplayProps {
  amount: number
  currency?: string
  className?: string
}

export function CurrencyDisplay({ amount, currency = 'USD', className }: CurrencyDisplayProps) {
  const locale = useLocale()
  return (
    <span className={cn('tabular-nums', className)}>
      {formatCurrency(amount, currency, locale)}
    </span>
  )
}
