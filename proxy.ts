import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '@/lib/auth';

export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Protect admin routes
  if (pathname.startsWith('/admin')) {
    const token = req.cookies.get('tt_token')?.value;
    if (!token) {
      return NextResponse.redirect(new URL('/auth/login?redirect=/admin', req.url));
    }
    const payload = await verifyToken(token);
    if (!payload || payload.role !== 'ADMIN') {
      return NextResponse.redirect(new URL('/auth/login?redirect=/admin', req.url));
    }
  }

  // Protect checkout (optional — allow guest checkout via redirect after order)
  if (pathname.startsWith('/checkout')) {
    // Allow all — guest checkout supported
    return NextResponse.next();
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*', '/checkout/:path*'],
};