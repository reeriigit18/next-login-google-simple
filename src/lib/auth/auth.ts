// lib/auth.ts
import { getToken } from 'next-auth/jwt'
import { NextRequest } from 'next/server'

export interface AuthUser {
  role: 'admin' | 'user' | 'store'
}

/**
 * ดึงและตรวจสอบ token จาก request โดยใช้ NEXTAUTH_SECRET
 */
export async function verifyToken(request: NextRequest): Promise<AuthUser | null> {
  const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET })
  if (!token || !token.role) return null

  return {
    role: token.role as 'admin' | 'user' | 'store'
  }
}

export function isAdmin(user: AuthUser | null): boolean {
  return user?.role === 'admin'
}

export function isStore(user: AuthUser | null): boolean {
  return user?.role === 'store'
}

export function isUser(user: AuthUser | null): boolean {
  return user?.role === 'user'
}
