import createMiddleware from 'next-intl/middleware'
import { type NextRequest, NextResponse } from 'next/server'
import { routing } from '@/lib/i18n/routing'

const intlMiddleware = createMiddleware(routing)

// Paths that require authentication
const PROTECTED_PATHS = [
  '/dashboard',
  '/brand/dashboard',
  '/brand/programs',
  '/brand/applications',
]

// Paths that are only accessible when NOT authenticated
const AUTH_PATHS = ['/login', '/signup']

export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname

  // Handle affiliate redirect — no locale prefix needed
  if (pathname.startsWith('/r/')) {
    return NextResponse.next()
  }

  // Handle @handle URLs: /@username → /ar/username (with locale)
  // e.g., /@sarah → /ar/sarah, /en/@sarah → /en/sarah
  // Use decodeURIComponent in case @ is encoded as %40
  const decoded = decodeURIComponent(pathname)
  const segments = decoded.split('/').filter(Boolean)
  if (segments.length === 1 && segments[0].startsWith('@')) {
    return NextResponse.redirect(new URL(`/ar/${segments[0].slice(1)}`, request.url))
  }
  if (segments.length === 2 && ['ar', 'en'].includes(segments[0]) && segments[1].startsWith('@')) {
    return NextResponse.redirect(new URL(`/${segments[0]}/${segments[1].slice(1)}`, request.url))
  }

  // Strip locale prefix for path matching
  const pathnameWithoutLocale = pathname.replace(/^\/(en|ar)/, '') || '/'

  // Check if path is protected
  const isProtectedPath = PROTECTED_PATHS.some((p) =>
    pathnameWithoutLocale.startsWith(p)
  )

  // Check if path is auth-only
  const isAuthPath = AUTH_PATHS.some((p) =>
    pathnameWithoutLocale.startsWith(p)
  )

  if (isProtectedPath || isAuthPath) {
    // Read session from Supabase cookie
    const supabaseToken =
      request.cookies.get('sb-access-token')?.value ??
      request.cookies.get(
        `sb-${process.env.NEXT_PUBLIC_SUPABASE_URL?.split('//')[1]?.split('.')[0]}-auth-token`
      )?.value

    const isLoggedIn = !!supabaseToken

    if (isProtectedPath && !isLoggedIn) {
      // Redirect to login, preserving locale
      const locale = pathname.split('/')[1]
      const validLocale = ['en', 'ar'].includes(locale) ? locale : 'ar'
      const loginUrl = new URL(`/${validLocale}/login`, request.url)
      loginUrl.searchParams.set('redirect', pathname)
      return NextResponse.redirect(loginUrl)
    }

    if (isAuthPath && isLoggedIn) {
      // Redirect authenticated users to dashboard
      const locale = pathname.split('/')[1]
      const validLocale = ['en', 'ar'].includes(locale) ? locale : 'ar'
      return NextResponse.redirect(new URL(`/${validLocale}/dashboard`, request.url))
    }
  }

  return intlMiddleware(request)
}

export const config = {
  matcher: [
    // Match all pathnames except for
    // - API routes
    // - Next.js internals (_next)
    // - Static files (favicon, etc.)
    '/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
