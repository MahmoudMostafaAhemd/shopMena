import { createClient } from '@supabase/supabase-js'

/**
 * Tracks a click event for an affiliate link.
 * Uses service role to bypass RLS for anonymous click tracking.
 * This should be called asynchronously (non-blocking).
 */
export async function trackClick(params: {
  linkId: string
  country: string | null
  ip: string | null
  userAgent: string | null
  referer: string | null
}): Promise<void> {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  )

  // Insert click event
  await supabase.from('click_events').insert({
    link_id: params.linkId,
    visitor_country: params.country,
    visitor_ip: params.ip,
    user_agent: params.userAgent,
    referer: params.referer,
  })

  // Increment click counter
  await supabase.rpc('increment_link_clicks', { p_link_id: params.linkId })
}
