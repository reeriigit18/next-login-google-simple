// /app/api/admin/storetype/[id]/route.ts

import { NextRequest, NextResponse } from 'next/server';
import { verifyToken, isAdmin } from '@/lib/auth/auth';
import { prisma } from '@/lib/prisma/prisma'; // ใช้ Prisma หรือ DB client ที่คุณใช้
import { bucket } from '@/lib/firebase/firebaseAdmin';

export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  const user = await verifyToken(req);
  if (!isAdmin(user)) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }
  const {id}  = await params;
  const storeTypeId = id;

  try {
    // ค้นหา storeType เดิมก่อน (เพื่อรู้ชื่อไฟล์ logo)
    const storeType = await prisma.storeType.findUnique({
      where: { id: storeTypeId },
    });

    if (!storeType) {
      return NextResponse.json({ error: 'ไม่พบ Store Type' }, { status: 404 });
    }

    // ลบโลโก้จาก Firebase Storage
    if (storeType.logo) {
      const file = bucket.file(`storetypes/${storeType.logo}`);
      await file.delete().catch(() => {
        console.warn(`ไม่สามารถลบโลโก้: ${storeType.logo}`);
      });
    }

    // ลบข้อมูลจากฐานข้อมูล
    await prisma.storeType.delete({
      where: { id: storeTypeId },
    });

    return NextResponse.json({ message: 'ลบสำเร็จ' }, { status: 200 });
  } catch (error) {
    console.error('เกิดข้อผิดพลาด:', error);
    return NextResponse.json({ error: 'ลบไม่สำเร็จ' }, { status: 500 });
  }
}
