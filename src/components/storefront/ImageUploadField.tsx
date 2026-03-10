'use client'

import { useRef, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Loader2, Upload, X } from 'lucide-react'

interface Props {
  value: string
  onChange: (url: string) => void
}

export function ImageUploadField({ value, onChange }: Props) {
  const supabase = createClient()
  const inputRef = useRef<HTMLInputElement>(null)
  const [uploading, setUploading] = useState(false)

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    try {
      const ext = file.name.split('.').pop()
      const path = `posts/${Date.now()}.${ext}`
      const { error } = await supabase.storage
        .from('product-images')
        .upload(path, file, { upsert: true })
      if (error) throw error
      const { data } = supabase.storage.from('product-images').getPublicUrl(path)
      onChange(data.publicUrl)
    } catch (err) {
      console.error('[ImageUploadField]', err)
    } finally {
      setUploading(false)
      if (inputRef.current) inputRef.current.value = ''
    }
  }

  return (
    <div className="space-y-2">
      {value ? (
        <div className="relative w-full aspect-square max-w-xs rounded-xl overflow-hidden border border-[#0D0D0D]/8">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={value} alt="" className="w-full h-full object-cover" />
          <button
            type="button"
            onClick={() => onChange('')}
            className="absolute top-2 end-2 bg-white rounded-full p-1 shadow-md hover:bg-red-50"
          >
            <X className="h-3.5 w-3.5 text-red-500" />
          </button>
        </div>
      ) : (
        <div
          onClick={() => inputRef.current?.click()}
          className="w-full aspect-square max-w-xs rounded-xl border-2 border-dashed border-[#0D0D0D]/15 flex flex-col items-center justify-center gap-2 cursor-pointer hover:border-[#C8A97E] hover:bg-[#C8A97E]/5 transition-all"
        >
          {uploading ? (
            <Loader2 className="h-6 w-6 animate-spin text-[#C8A97E]" />
          ) : (
            <>
              <Upload className="h-6 w-6 text-[#0D0D0D]/30" />
              <span className="text-xs text-[#0D0D0D]/40">اضغط لرفع صورة</span>
            </>
          )}
        </div>
      )}
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFile}
      />
      {!value && (
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={uploading}
          onClick={() => inputRef.current?.click()}
        >
          {uploading ? <Loader2 className="h-3.5 w-3.5 animate-spin me-1.5" /> : <Upload className="h-3.5 w-3.5 me-1.5" />}
          رفع صورة
        </Button>
      )}
    </div>
  )
}
