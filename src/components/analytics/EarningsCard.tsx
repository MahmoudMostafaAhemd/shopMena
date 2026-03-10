import { Card, CardContent } from '@/components/ui/card'
import { CurrencyDisplay } from '@/components/shared/CurrencyDisplay'
import { TrendingUp, TrendingDown } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { LucideIcon } from 'lucide-react'

interface EarningsCardProps {
  title: string
  amount: number
  currency?: string
  change?: number  // percentage change
  icon?: LucideIcon
  className?: string
}

export function EarningsCard({ title, amount, currency = 'USD', change, icon: Icon, className }: EarningsCardProps) {
  const isPositive = (change ?? 0) >= 0

  return (
    <Card className={cn('border-[#0D0D0D]/8 bg-white shadow-none', className)}>
      <CardContent className="p-5">
        <div className="flex items-start justify-between mb-3">
          <p className="text-sm font-medium text-[#0D0D0D]/55">{title}</p>
          {Icon && (
            <div className="w-8 h-8 rounded-lg bg-[#C8A97E]/15 flex items-center justify-center">
              <Icon className="h-4 w-4 text-[#C8A97E]" />
            </div>
          )}
        </div>
        <div className="space-y-1">
          <CurrencyDisplay amount={amount} currency={currency} className="text-2xl font-bold text-[#0D0D0D]" />
          {change !== undefined && (
            <div className={cn('flex items-center gap-1 text-xs font-medium', isPositive ? 'text-green-600' : 'text-red-500')}>
              {isPositive ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
              <span>{Math.abs(change)}% هذا الشهر</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
