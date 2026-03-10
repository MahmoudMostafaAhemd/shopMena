'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Plus, Trash2 } from 'lucide-react'
import { MENA_COUNTRIES } from '@/config/countries'
import type { GeoRule } from '@/lib/geo/store-map'

interface GeoRulesEditorProps {
  value: GeoRule[]
  onChange: (rules: GeoRule[]) => void
}

export function GeoRulesEditor({ value, onChange }: GeoRulesEditorProps) {
  function addRule() {
    onChange([...value, { country: '', url: '' }])
  }

  function removeRule(index: number) {
    onChange(value.filter((_, i) => i !== index))
  }

  function updateRule(index: number, field: keyof GeoRule, val: string) {
    const updated = value.map((rule, i) =>
      i === index ? { ...rule, [field]: val } : rule
    )
    onChange(updated)
  }

  return (
    <div className="space-y-3">
      {value.map((rule, index) => (
        <div key={index} className="flex items-center gap-2">
          <Select value={rule.country} onValueChange={(v) => updateRule(index, 'country', v)}>
            <SelectTrigger className="w-40 h-9 text-sm">
              <SelectValue placeholder="الدولة" />
            </SelectTrigger>
            <SelectContent>
              {MENA_COUNTRIES.map((c) => (
                <SelectItem key={c.code} value={c.code}>
                  {c.flag} {c.nameAr}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Input
            value={rule.url}
            onChange={(e) => updateRule(index, 'url', e.target.value)}
            placeholder="https://example.sa/product"
            className="flex-1 h-9 text-sm"
          />

          <Button
            variant="ghost"
            size="icon"
            onClick={() => removeRule(index)}
            className="h-9 w-9 text-red-400 hover:text-red-600 hover:bg-red-50 flex-shrink-0"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      ))}

      <Button
        variant="outline"
        size="sm"
        onClick={addRule}
        className="border-dashed border-[#0D0D0D]/25 text-[#0D0D0D]/60 hover:text-[#0D0D0D]"
      >
        <Plus className="h-3.5 w-3.5 me-1.5" />
        إضافة قاعدة دولة
      </Button>
    </div>
  )
}
