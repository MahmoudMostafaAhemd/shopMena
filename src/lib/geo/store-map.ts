/**
 * Maps country codes to regional store URLs.
 * Used as a fallback when no specific geo_rules are set on a link.
 */
export const COUNTRY_STORE_MAP: Record<string, string> = {
  SA: 'https://www.amazon.sa',
  AE: 'https://www.amazon.ae',
  EG: 'https://www.amazon.eg',
  KW: 'https://www.amazon.ae',
  QA: 'https://www.amazon.ae',
  BH: 'https://www.amazon.ae',
  OM: 'https://www.amazon.ae',
}

export interface GeoRule {
  country: string
  url: string
}

/**
 * Resolves the redirect URL for a given country using geo_rules.
 * Falls back to original_url if no match found.
 */
export function resolveGeoUrl(
  geoRules: GeoRule[],
  country: string | null,
  fallbackUrl: string
): string {
  if (!country || !geoRules.length) return fallbackUrl

  const match = geoRules.find((rule) => rule.country === country)
  return match?.url ?? fallbackUrl
}
