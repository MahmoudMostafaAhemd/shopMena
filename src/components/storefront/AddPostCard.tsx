'use client'

import { useState } from 'react'
import { AddPostDialog } from './AddPostDialog'
import { Instagram, Youtube, ImagePlus } from 'lucide-react'
import type { PostType } from '@/lib/supabase/types'

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.98a8.27 8.27 0 004.83 1.55V7.07a4.85 4.85 0 01-1.06-.38z" />
    </svg>
  )
}

const TILES: { type: PostType; label: string; icon: React.ReactNode }[] = [
  { type: 'instagram', label: 'Instagram', icon: <Instagram className="h-5 w-5" /> },
  { type: 'tiktok',    label: 'TikTok',    icon: <TikTokIcon className="h-5 w-5" /> },
  { type: 'youtube',  label: 'YouTube',    icon: <Youtube className="h-5 w-5" /> },
  { type: 'manual',   label: 'Manual',     icon: <ImagePlus className="h-5 w-5" /> },
]

interface Props {
  creatorId: string
  sectionId: string
  nextOrder: number
}

export function AddPostCard({ creatorId, sectionId, nextOrder }: Props) {
  const [dialogType, setDialogType] = useState<PostType | null>(null)

  return (
    <>
      {/* Dark add card */}
      <div className="aspect-square bg-[#111111] rounded-2xl overflow-hidden flex flex-col items-center justify-center gap-3 p-4">
        <p className="text-white/40 text-[10px] font-semibold tracking-widest uppercase mb-1">
          Add Post
        </p>
        {/* 2×2 icon grid */}
        <div className="grid grid-cols-2 gap-2 w-full max-w-[120px]">
          {TILES.map((tile) => (
            <button
              key={tile.type}
              onClick={() => setDialogType(tile.type)}
              className="aspect-square bg-white/8 hover:bg-white/15 rounded-xl flex flex-col items-center justify-center gap-1.5 transition-colors group"
            >
              <span className="text-white/60 group-hover:text-white transition-colors">
                {tile.icon}
              </span>
              <span className="text-white/40 group-hover:text-white/70 text-[8px] font-medium tracking-wide transition-colors leading-none">
                {tile.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      {dialogType && (
        <AddPostDialog
          open={!!dialogType}
          onOpenChange={(open) => { if (!open) setDialogType(null) }}
          creatorId={creatorId}
          sectionId={sectionId}
          defaultType={dialogType}
          nextOrder={nextOrder}
        />
      )}
    </>
  )
}
