import { NextResponse, type NextRequest } from 'next/server';

export function proxy(request: NextRequest) {
  try { decodeURIComponent(request.nextUrl.pathname); }
  catch (error) {
    if (!(error instanceof URIError)) throw error;
    return new NextResponse('Bad Request', { status: 400, headers: {
      'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow',
    } });
  }
  return NextResponse.next();
}

export const config = { matcher: ['/bai-viet/:path*', '/du-an/:path*'] };
