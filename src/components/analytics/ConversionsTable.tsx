import { Badge } from '@/components/ui/badge'
import { CurrencyDisplay } from '@/components/shared/CurrencyDisplay'
import type { Database } from '@/lib/supabase/types'

type Conversion = Database['public']['Tables']['conversions']['Row']

interface ConversionsTableProps {
  conversions: Conversion[]
}

const STATUS_STYLES = {
  pending: 'bg-amber-50 text-amber-700 border-amber-200',
  confirmed: 'bg-green-50 text-green-700 border-green-200',
  rejected: 'bg-red-50 text-red-700 border-red-200',
}

const STATUS_LABELS = {
  pending: 'معلق',
  confirmed: 'مؤكد',
  rejected: 'مرفوض',
}

export function ConversionsTable({ conversions }: ConversionsTableProps) {
  if (!conversions.length) {
    return (
      <div className="py-12 text-center text-[#0D0D0D]/40 text-sm">
        لا توجد تحويلات حتى الآن
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-[#0D0D0D]/8">
            <th className="text-start py-3 px-4 font-medium text-[#0D0D0D]/50 w-32">التاريخ</th>
            <th className="text-start py-3 px-4 font-medium text-[#0D0D0D]/50">قيمة الطلب</th>
            <th className="text-start py-3 px-4 font-medium text-[#0D0D0D]/50">العمولة</th>
            <th className="text-start py-3 px-4 font-medium text-[#0D0D0D]/50">الحالة</th>
          </tr>
        </thead>
        <tbody>
          {conversions.map((conv) => (
            <tr key={conv.id} className="border-b border-[#0D0D0D]/5 hover:bg-[#0D0D0D]/2">
              <td className="py-3 px-4 text-[#0D0D0D]/55">
                {new Date(conv.created_at).toLocaleDateString('ar-SA')}
              </td>
              <td className="py-3 px-4 font-medium text-[#0D0D0D]">
                <CurrencyDisplay amount={conv.order_value ?? 0} currency={conv.currency} />
              </td>
              <td className="py-3 px-4 font-semibold text-[#C8A97E]">
                <CurrencyDisplay amount={conv.commission ?? 0} currency={conv.currency} />
              </td>
              <td className="py-3 px-4">
                <Badge className={`${STATUS_STYLES[conv.status]} border text-xs`}>
                  {STATUS_LABELS[conv.status]}
                </Badge>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
