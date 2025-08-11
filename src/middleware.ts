import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { getToken } from 'next-auth/jwt'

export async function middleware(request: NextRequest) {
  const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET })
  const { pathname } = request.nextUrl

  
  // ✅ ตรวจสอบเฉพาะ API route ว่าอนุญาตให้เรียกเฉพาะ localhost
  if (pathname.startsWith('/api/')) {
    const ip = request.headers.get('x-forwarded-for')  || ''
    const isLocalhost = ip.startsWith('127.') || ip.startsWith('::1') || ip === '::ffff:127.0.0.1'

    if (!isLocalhost) {
      return NextResponse.json({ error: 'API access restricted to localhost' }, { status: 403 })
    }
  }

  // ✅ กำหนด public paths ที่เข้าถึงได้โดยไม่ต้อง login
  const isPublicPath =
    pathname === '/' ||
    pathname === '/user' ||
    pathname.startsWith('/auth/login') ||
    pathname.startsWith('/api/auth')

  // ✅ ถ้ายังไม่ได้ login และพยายามเข้าหน้า private
  if (!token && !isPublicPath) {
    return NextResponse.redirect(new URL('/auth/login', request.url))
  }

  // ✅ ถ้ามี token (login แล้ว)
  if (token) {
    const role = token.role

    // 🔐 จำกัดสิทธิ์การเข้าถึงแต่ละ role
    if (pathname.startsWith('/admin') && role !== 'admin') {
      return NextResponse.redirect(new URL('/auth/login', request.url))
    }

    if (pathname.startsWith('/store') && role !== 'store') {
      return NextResponse.redirect(new URL('/auth/login', request.url))
    }

    if (pathname.startsWith('/user') && role !== 'user') {
      return NextResponse.redirect(new URL('/auth/login', request.url))
    }
  }

  // ✅ ถ้าไม่ติดเงื่อนไขใด ๆ ปล่อยผ่าน
  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'], // skip static files
}
