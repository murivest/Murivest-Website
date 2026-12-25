import { NextResponse, type NextRequest } from 'next/server'

const REDIRECT_STATUS = 308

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

export function proxy(request: NextRequest) {
  const domainRedirect = handleDomainRouting(request)
  if (domainRedirect) return domainRedirect

  const response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  })

  response.headers.set('X-Frame-Options', 'DENY')
  response.headers.set('X-Content-Type-Options', 'nosniff')
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin')

  return response
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
}
