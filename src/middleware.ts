
import { NextResponse, type NextRequest } from 'next/server'

// ─────────────────────────────────────────────────────────────
// CONFIGURATION
// ─────────────────────────────────────────────────────────────

const REDIRECT_STATUS = 308

const KENYA_DOMAINS = [
  'murivest.co.ke',
  'www.murivest.co.ke',
]

// ─────────────────────────────────────────────────────────────
// DOMAIN ROUTING
// ─────────────────────────────────────────────────────────────

function handleDomainRouting(
  request: NextRequest
): NextResponse | null {
  const hostname = (request.headers.get('host') || '')
    .split(':')[0]
    .toLowerCase()

  const { pathname, search } = request.nextUrl

  // Redirect Kenya domain to the main website's Kenya section.
  if (KENYA_DOMAINS.includes(hostname)) {
    const targetPath = pathname.startsWith('/kenya')
      ? pathname
      : `/kenya${pathname === '/' ? '' : pathname}`

    const destination = new URL(
      `https://murivest.com${targetPath}${search}`
    )

    return NextResponse.redirect(
      destination,
      REDIRECT_STATUS
    )
  }

  return null
}

// ─────────────────────────────────────────────────────────────
// MAIN MIDDLEWARE
// ─────────────────────────────────────────────────────────────

export function middleware(request: NextRequest) {

  // 1. Handle domain redirects.
  const domainRedirect = handleDomainRouting(request)

  if (domainRedirect) {
    return domainRedirect
  }

  // 2. Continue normal website requests.
  const response = NextResponse.next()

  // 3. Security headers.
  response.headers.set(
    'X-Frame-Options',
    'DENY'
  )

  response.headers.set(
    'X-Content-Type-Options',
    'nosniff'
  )

  response.headers.set(
    'Referrer-Policy',
    'strict-origin-when-cross-origin'
  )

  return response
}

// ─────────────────────────────────────────────────────────────
// MATCHER CONFIGURATION
// ─────────────────────────────────────────────────────────────

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
}
