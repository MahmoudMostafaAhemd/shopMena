import { NextRequest, NextResponse } from 'next/server'

function extractMeta(html: string, property: string): string | null {
  const patterns = [
    new RegExp(`<meta[^>]+property=["']${property}["'][^>]+content=["']([^"'\\n]+)["']`, 'i'),
    new RegExp(`<meta[^>]+content=["']([^"'\\n]+)["'][^>]+property=["']${property}["']`, 'i'),
    new RegExp(`<meta[^>]+name=["']${property}["'][^>]+content=["']([^"'\\n]+)["']`, 'i'),
    new RegExp(`<meta[^>]+content=["']([^"'\\n]+)["'][^>]+name=["']${property}["']`, 'i'),
  ]
  for (const p of patterns) {
    const match = html.match(p)
    if (match?.[1]?.trim()) return match[1].trim()
  }
  return null
}

function resolveUrl(src: string, base: string): string | null {
  if (!src) return null
  try {
    if (src.startsWith('http')) return src
    return new URL(src, new URL(base).origin).href
  } catch {
    return null
  }
}

export async function GET(request: NextRequest) {
  const url = request.nextUrl.searchParams.get('url')

  if (!url) return NextResponse.json({ error: 'URL required' }, { status: 400 })

  try { new URL(url) } catch {
    return NextResponse.json({ error: 'Invalid URL' }, { status: 400 })
  }

  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 10_000)

  try {
    const res = await fetch(url, {
      signal: controller.signal,
      redirect: 'follow',
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.9,ar;q=0.8',
        'Accept-Encoding': 'gzip, deflate, br',
        'Cache-Control': 'no-cache',
        'Sec-Fetch-Dest': 'document',
        'Sec-Fetch-Mode': 'navigate',
        'Sec-Fetch-Site': 'none',
      },
    })

    clearTimeout(timeout)

    if (!res.ok) {
      return NextResponse.json({ error: `Site returned ${res.status}` }, { status: 400 })
    }

    const contentType = res.headers.get('content-type') ?? ''
    if (!contentType.includes('text/html')) {
      // For direct image/media URLs, just return the URL itself as image
      if (contentType.startsWith('image/')) {
        return NextResponse.json({ title: null, image: url, description: null })
      }
      return NextResponse.json({ error: 'Not an HTML page' }, { status: 400 })
    }

    // Read up to 150KB (enough to capture <head>)
    const reader = res.body?.getReader()
    const decoder = new TextDecoder()
    let html = ''
    let bytes = 0

    if (reader) {
      while (bytes < 150_000) {
        const { done, value } = await reader.read()
        if (done) break
        html += decoder.decode(value, { stream: true })
        bytes += value?.length ?? 0
        // Stop once we've passed </head>
        if (html.includes('</head>')) break
      }
      reader.cancel()
    }

    const title =
      extractMeta(html, 'og:title') ??
      extractMeta(html, 'twitter:title') ??
      html.match(/<title[^>]*>([^<]+)<\/title>/i)?.[1]?.trim() ??
      null

    let image =
      extractMeta(html, 'og:image') ??
      extractMeta(html, 'og:image:url') ??
      extractMeta(html, 'twitter:image') ??
      extractMeta(html, 'twitter:image:src') ??
      null

    // Amazon: extract from data-a-dynamic-image (JSON map of url→[w,h])
    if (!image) {
      const dynamicImg = html.match(/data-a-dynamic-image=["'](\{[^"']+\})["']/i)?.[1]
      if (dynamicImg) {
        try {
          const map: Record<string, number[]> = JSON.parse(dynamicImg.replace(/&quot;/g, '"'))
          // Pick the largest image (highest width)
          const best = Object.entries(map).sort((a, b) => (b[1][0] ?? 0) - (a[1][0] ?? 0))[0]
          if (best) image = best[0]
        } catch { /* ignore */ }
      }
    }

    // Amazon: fallback to landingImage src
    if (!image) {
      image = html.match(/id=["']landingImage["'][^>]*src=["']([^"']+)["']/i)?.[1] ??
              html.match(/id=["']landingImage["'][^>]*data-old-hires=["']([^"']+)["']/i)?.[1] ??
              null
    }

    // Generic fallback: first large <img> with https src (skip icons/logos)
    if (!image) {
      const imgTags = [...html.matchAll(/<img[^>]+src=["'](https:\/\/[^"']+\.(?:jpg|jpeg|png|webp)[^"']*)["']/gi)]
      const candidate = imgTags.find(m => !m[1].includes('logo') && !m[1].includes('icon') && !m[1].includes('sprite'))
      if (candidate) image = candidate[1]
    }

    const description =
      extractMeta(html, 'og:description') ??
      extractMeta(html, 'description') ??
      null

    return NextResponse.json({
      title,
      image: resolveUrl(image ?? '', url),
      description,
    })
  } catch (err) {
    clearTimeout(timeout)
    const message = err instanceof Error ? err.message : 'Unknown error'
    console.error('[meta] fetch failed:', url, message)

    if (message.includes('abort') || message.includes('timeout')) {
      return NextResponse.json({ error: 'Request timed out' }, { status: 408 })
    }
    return NextResponse.json({ error: `Failed to fetch: ${message}` }, { status: 500 })
  }
}
