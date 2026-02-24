import { NextRequest, NextResponse } from 'next/server'

export function middleware(request: NextRequest) {
  const hostname = request.headers.get('host') || ''
  const pathname = request.nextUrl.pathname

  // kochaver.com → (portfolio) route group
  // No rewrite needed — (portfolio) is the default route group
  if (hostname.includes('kochaver.com') || hostname.includes('localhost')) {
    return NextResponse.next()
  }

  // thesaunabuild.com → sauna-build routes
  if (hostname.includes('thesaunabuild.com')) {
    // Skip if already on sauna-build paths
    if (pathname.startsWith('/sauna-build')) {
      return NextResponse.next()
    }
    return NextResponse.rewrite(
      new URL(`/sauna-build${pathname}`, request.url)
    )
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!api|_next|_static|_vercel|favicon.ico|admin).*)'],
}
