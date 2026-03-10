import { customAlphabet } from 'nanoid'

// URL-safe alphabet, no ambiguous chars (0, O, I, l)
const nanoid = customAlphabet('abcdefghjkmnpqrstuvwxyz23456789', 8)

export function generateLinkCode(): string {
  return nanoid()
}

export function buildAffiliateUrl(linkCode: string, baseUrl?: string): string {
  const base = baseUrl ?? process.env.NEXT_PUBLIC_APP_URL ?? 'https://shopmena.com'
  return `${base}/r/${linkCode}`
}
