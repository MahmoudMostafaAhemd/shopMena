'use client'

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { useLocale } from 'next-intl'

interface ClickData {
  day: string
  clicks: number
}

interface ClicksChartProps {
  data: ClickData[]
}

export function ClicksChart({ data }: ClicksChartProps) {
  const locale = useLocale()

  const formatted = data.map((d) => ({
    ...d,
    label: new Date(d.day).toLocaleDateString(locale === 'ar' ? 'ar-SA' : 'en-US', {
      month: 'short',
      day: 'numeric',
    }),
  }))

  if (!data.length) {
    return (
      <div className="h-48 flex items-center justify-center text-[#0D0D0D]/40 text-sm">
        لا توجد بيانات بعد
      </div>
    )
  }

  return (
    <ResponsiveContainer width="100%" height={220}>
      <LineChart data={formatted} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#0D0D0D10" />
        <XAxis
          dataKey="label"
          tick={{ fontSize: 11, fill: '#0D0D0D80' }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          tick={{ fontSize: 11, fill: '#0D0D0D80' }}
          axisLine={false}
          tickLine={false}
        />
        <Tooltip
          contentStyle={{
            background: '#fff',
            border: '1px solid #0D0D0D15',
            borderRadius: 12,
            fontSize: 12,
          }}
        />
        <Line
          type="monotone"
          dataKey="clicks"
          stroke="#C8A97E"
          strokeWidth={2.5}
          dot={false}
          activeDot={{ r: 5, fill: '#C8A97E' }}
        />
      </LineChart>
    </ResponsiveContainer>
  )
}
