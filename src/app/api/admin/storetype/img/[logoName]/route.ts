// /app/api/admin/storetype/logo/[logoName]/route.ts

import { NextRequest, NextResponse } from 'next/server';
import { verifyToken, isAdmin } from '@/lib/auth/auth';
import { getLogoFromFirebase } from '@/lib/firebase/storage/storetype';

export async function GET(
  req: NextRequest,
  { params }: { params: { logoName: string } }
) {
  const user = await verifyToken(req);
  if (!isAdmin(user)) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }
  const {logoName} = await params;
 
  if (!logoName) {
    return NextResponse.json({ error: 'ต้องระบุชื่อไฟล์ logo' }, { status: 400 });
  }

  try {
    const fileBuffer = await getLogoFromFirebase(logoName,`storetypes`);

    if (!fileBuffer) {
      return NextResponse.json({ error: 'ไม่พบไฟล์ใน Firebase Storage' }, { status: 404 });
    }

    return new Response(fileBuffer, {
      headers: {
        'Content-Type': 'image/png',
        'Content-Disposition': `inline; filename="${logoName}"`,
      },
    });
  } catch (error) {
    return NextResponse.json({ error: 'เกิดข้อผิดพลาดในการโหลดภาพ' }, { status: 500 });
  }
}
