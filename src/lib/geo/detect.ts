/**
 * Detects visitor country from request headers.
 * Supports Vercel Edge (x-vercel-ip-country) and Cloudflare (CF-IPCountry).
 */
export function detectCountry(request: Request): string | null {
  // Vercel Edge deployment
  const vercelCountry = request.headers.get('x-vercel-ip-country')
  if (vercelCountry) return vercelCountry

  // Cloudflare Workers / Pages
  const cfCountry = request.headers.get('CF-IPCountry')
  if (cfCountry && cfCountry !== 'XX') return cfCountry

  // Next.js built-in geo (older versions)
  const nextGeo = request.headers.get('x-forwarded-for')
  if (nextGeo) return null // Can't reliably detect country from IP on edge

  return null
}

/**
 * Gets visitor IP address from request headers.
 */
export function detectIP(request: Request): string | null {
  return (
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
    request.headers.get('x-real-ip') ??
    null
  )
}
