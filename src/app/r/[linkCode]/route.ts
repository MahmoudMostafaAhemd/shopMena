import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { detectCountry, detectIP } from '@/lib/geo/detect'
import { resolveGeoUrl, type GeoRule } from '@/lib/geo/store-map'

// Use service role for server-side operations (bypasses RLS for click tracking)
function getServiceClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  )
}

export async function GET(
  request: Request,
  { params }: { params: Promise<{ linkCode: string }> }
) {
  const { linkCode } = await params

  if (!linkCode) {
    return NextResponse.redirect(new URL('/', request.url))
  }

  const supabase = getServiceClient()

  // 1. Look up the affiliate link
  const { data: link, error } = await supabase
    .from('affiliate_links')
    .select('id, original_url, geo_rules, creator_id')
    .eq('link_code', linkCode)
    .single()

  if (error || !link) {
    // Link not found — redirect to homepage
    return NextResponse.redirect(new URL('/', request.url))
  }

  // 2. Detect visitor country
  const country = detectCountry(request)
  const ip = detectIP(request)

  // 3. Resolve redirect URL using geo rules
  const geoRules = (link.geo_rules as GeoRule[]) ?? []
  const redirectUrl = resolveGeoUrl(geoRules, country, link.original_url)

  // 4. Track click asynchronously (non-blocking — use waitUntil in edge, or fire-and-forget)
  const clickInsert = supabase.from('click_events').insert({
    link_id: link.id,
    visitor_country: country,
    visitor_ip: ip,
    user_agent: request.headers.get('user-agent'),
    referer: request.headers.get('referer'),
  })

  const clickIncrement = supabase.rpc('increment_link_clicks', {
    p_link_id: link.id,
  })

  // Fire and forget — do not await (non-blocking redirect)
  Promise.all([clickInsert, clickIncrement]).catch(() => {
    // Silently ignore tracking errors to not block the redirect
  })

  // 5. Redirect visitor to the resolved URL
  return NextResponse.redirect(redirectUrl, {
    status: 307,
    headers: {
      'Cache-Control': 'no-store, no-cache, must-revalidate',
      'X-Robots-Tag': 'noindex',
    },
  })
}

export const runtime = 'edge'
