'use client'

import { Badge } from '@/components/ui/badge'
import { CopyButton } from '@/components/shared/CopyButton'
import { MousePointerClick, ExternalLink, ShoppingBag } from 'lucide-react'
import { buildAffiliateUrl } from '@/lib/affiliate/link-generator'
import type { Database } from '@/lib/supabase/types'

type AffiliateLink = Database['public']['Tables']['affiliate_links']['Row']

interface LinkCardProps {
  link: AffiliateLink
}

export function LinkCard({ link }: LinkCardProps) {
  const affiliateUrl = buildAffiliateUrl(link.link_code)

  return (
    <div className="bg-white rounded-2xl border border-[#0D0D0D]/8 p-4 hover:shadow-md transition-shadow group">
      <div className="flex items-start gap-3">
        {/* Product image or placeholder */}
        <div className="w-14 h-14 rounded-xl bg-[#0D0D0D]/5 flex items-center justify-center flex-shrink-0 overflow-hidden">
          {link.image_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={link.image_url} alt="" className="w-full h-full object-cover" />
          ) : (
            <ShoppingBag className="h-5 w-5 text-[#0D0D0D]/25" />
          )}
        </div>

        <div className="flex-1 min-w-0">
          <div className="font-medium text-[#0D0D0D] text-sm truncate mb-1">
            {link.title || link.original_url}
          </div>
          <div className="text-xs text-[#0D0D0D]/40 truncate mb-2 font-mono">
            {affiliateUrl}
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 text-xs text-[#0D0D0D]/50">
              <MousePointerClick className="h-3.5 w-3.5" />
              <span>{link.clicks.toLocaleString()} نقرة</span>
            </div>

            <div className="flex items-center gap-2 ms-auto">
              <a
                href={link.original_url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#0D0D0D]/40 hover:text-[#0D0D0D] transition-colors"
              >
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <CopyButton text={affiliateUrl} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
