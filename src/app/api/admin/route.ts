// app/api/admin/route.ts
import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '../auth/[...nextauth]/route';
import { Session } from "next-auth";

interface ExtendedSession extends Session {
    user: {
      name: string;
      email: string;
      image?: string | null;
      role: string;
    };
  }
export async function GET(req: Request) {
  const session =( await getServerSession(authOptions)) as ExtendedSession;

  if (!session) {
    return NextResponse.redirect(new URL('/auth/login', req.url));
  }

  // ✅ ตรวจสอบสิทธิ์ว่าเป็น admin
  if (session.user.role !== 'admin') {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  return NextResponse.json({ secretData: 'Top secret!' });
}
