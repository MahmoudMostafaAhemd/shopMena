'use client'

import { useState } from 'react'
import { ShelvesSection } from './ShelvesSection'
import { SocialSection } from './SocialSection'
import { AddSectionDialog } from './AddSectionDialog'
import { Plus } from 'lucide-react'
import type { SectionType, PostType } from '@/lib/supabase/types'

interface ShelfWithPreview {
  id: string
  name: string
  display_order: number
  item_count: number
  preview_images: string[]
}

interface PostWithCount {
  id: string
  type: PostType
  image_url: string | null
  display_order: number
  product_count: number
}

interface SectionWithContent {
  id: string
  name: string
  type: SectionType
  display_order: number
  shelves?: ShelfWithPreview[]
  posts?: PostWithCount[]
}

interface Props {
  creatorId: string
  sections: SectionWithContent[]
}

export function SectionTabs({ creatorId, sections }: Props) {
  const [activeId, setActiveId] = useState(sections[0]?.id ?? '')
  const [addOpen, setAddOpen] = useState(false)
  const hasShelvesSection = sections.some((s) => s.type === 'shelves')

  const activeSection = sections.find((s) => s.id === activeId)

  return (
    <div>
      {/* ── Underline tab bar ── */}
      <div className="border-b border-[#0D0D0D]/10 mb-6">
        <div className="flex items-end gap-0 overflow-x-auto scrollbar-none">
          {sections.map((section) => {
            const isActive = section.id === activeId
            return (
              <button
                key={section.id}
                onClick={() => setActiveId(section.id)}
                className={`
                  shrink-0 px-4 pb-3 pt-1 text-xs font-semibold tracking-widest uppercase transition-all
                  ${isActive
                    ? 'text-[#0D0D0D] border-b-2 border-[#0D0D0D] -mb-px'
                    : 'text-[#0D0D0D]/35 hover:text-[#0D0D0D]/60 border-b-2 border-transparent -mb-px'
                  }
                `}
              >
                {section.name}
              </button>
            )
          })}

          {/* + add section button */}
          <button
            onClick={() => setAddOpen(true)}
            className="shrink-0 px-3 pb-3 pt-1 text-[#0D0D0D]/30 hover:text-[#0D0D0D]/60 transition-colors -mb-px border-b-2 border-transparent"
            title="إضافة قسم"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* ── Tab content ── */}
      {!sections.length ? (
        <div className="text-center py-16 border-2 border-dashed border-[#0D0D0D]/8 rounded-2xl">
          <p className="text-[#0D0D0D]/40 text-sm mb-3">لا توجد أقسام بعد</p>
          <button
            onClick={() => setAddOpen(true)}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0D0D0D] border border-[#0D0D0D]/20 rounded-lg px-4 py-2 hover:bg-[#0D0D0D]/5 transition-all"
          >
            <Plus className="h-3.5 w-3.5" />
            إضافة قسم
          </button>
        </div>
      ) : activeSection?.type === 'shelves' ? (
        <ShelvesSection
          creatorId={creatorId}
          sectionId={activeSection.id}
          initialShelves={activeSection.shelves ?? []}
        />
      ) : activeSection ? (
        <SocialSection
          creatorId={creatorId}
          sectionId={activeSection.id}
          initialPosts={activeSection.posts ?? []}
        />
      ) : null}

      <AddSectionDialog
        open={addOpen}
        onOpenChange={setAddOpen}
        creatorId={creatorId}
        nextOrder={sections.length}
        hasShelvesSection={hasShelvesSection}
      />
    </div>
  )
}
