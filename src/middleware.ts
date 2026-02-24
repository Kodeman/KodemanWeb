import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const hostname = request.headers.get('host') || ''
  const url = request.nextUrl.clone()

  // Skip Payload admin, API routes, and already-prefixed paths
  if (
    url.pathname.startsWith('/admin') ||
    url.pathname.startsWith('/api') ||
    url.pathname.startsWith('/portfolio') ||
    url.pathname.startsWith('/sauna-build')
  ) {
    return NextResponse.next()
  }

  // Route based on domain
  if (hostname.includes('thesaunabuild.com')) {
    url.pathname = `/sauna-build${url.pathname}`
    return NextResponse.rewrite(url)
  }

  // Default to portfolio (kochaver.com, localhost, etc.)
  url.pathname = `/portfolio${url.pathname}`
  return NextResponse.rewrite(url)
}

export const config = {
  matcher: ['/((?!_next|static|favicon.ico|admin|api).*)'],
}
