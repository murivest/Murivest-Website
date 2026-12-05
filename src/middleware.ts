
import { NextResponse, type NextRequest } from 'next/server'

// ─────────────────────────────────────────────
// CONFIGURATION
// ─────────────────────────────────────────────

const REDIRECT_STATUS = 308

const COM_DOMAINS = ['murivest.com', 'www.murivest.com']
const KE_DOMAINS = ['murivest.co.ke', 'www.murivest.co.ke']

// ─────────────────────────────────────────────
// DOMAIN ROUTING
// ─────────────────────────────────────────────

function handleDomainRouting(request: NextRequest): NextResponse | null {
  const hostname = request.headers.get('host') || ''
  const { pathname, search } = request.nextUrl

  const isKeDomain = hostname === 'murivest.co.ke' || hostname === 'www.murivest.co.ke'

  if (isKeDomain) {
    const targetPath = pathname.startsWith('/kenya') ? pathname : `/kenya${pathname}`
    return NextResponse.redirect(
      new URL(`https://murivest.com${targetPath}${search}`),
      REDIRECT_STATUS
    )
  }

  return null
}
// ─────────────────────────────────────────────
// MAIN MIDDLEWARE
// ─────────────────────────────────────────────

export function middleware(request: NextRequest) {
  // 1. Domain routing
  const domainRedirect = handleDomainRouting(request)

  if (domainRedirect) return domainRedirect

  // 2. Continue request and preserve incoming cookies
  const response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  })

  // 3. Preserve cookies used by the website,
  // including cookie consent preferences.
  request.cookies.getAll().forEach((cookie) => {
    // Cookies remain available to the application.
  })

  // 4. Security headers
  response.headers.set('X-Frame-Options', 'DENY')
  response.headers.set('X-Content-Type-Options', 'nosniff')
  response.headers.set(
    'Referrer-Policy',
    'strict-origin-when-cross-origin'
  )

  return response
}

// ─────────────────────────────────────────────
// MATCHER
// ─────────────────────────────────────────────

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
}
