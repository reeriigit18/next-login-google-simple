// /app/api/admin/storetype/update/[id]/route.ts

import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma/prisma';
import { verifyToken, isAdmin } from '@/lib/auth/auth';
import { deleteLogoFromStorage, uploadLogoToStorage } from '@/lib/firebase/storage/storetype';


// helper: ตรวจสอบว่าเป็น ObjectId หรือไม่
const isValidObjectId = (id: string) => /^[a-f\d]{24}$/i.test(id);

// main PUT handler
export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  const user = await verifyToken(req);
  if (!isAdmin(user)) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  const storeTypeId = await params.id;
  if (!storeTypeId || !isValidObjectId(storeTypeId)) {
    return NextResponse.json({ message: 'Invalid ID' }, { status: 400 });
  }

  const formData = await req.formData();
  const storeTypeName = formData.get('storeTypeName');
  const newLogo = formData.get('logo');

  if (!storeTypeName || typeof storeTypeName !== 'string') {
    return NextResponse.json({ message: 'ชื่อประเภทร้านไม่ถูกต้อง' }, { status: 400 });
  }

  try {
    const existing = await prisma.storeType.findUnique({ where: { id: storeTypeId } });

    if (!existing) {
      return NextResponse.json({ message: 'ไม่พบประเภทร้านนี้' }, { status: 404 });
    }

    let updatedLogo = existing.logo;

    // ถ้ามีการอัปโหลดโลโก้ใหม่
    if (newLogo instanceof File) {
      await deleteLogoFromStorage(existing.logo,`storetypes`);
      updatedLogo = await uploadLogoToStorage(newLogo,`storetypes`);
    }

    const updated = await prisma.storeType.update({
      where: { id: storeTypeId },
      data: {
        storeTypeName,
        logo: updatedLogo,
      },
    });

    return NextResponse.json({
      message: 'อัปเดตข้อมูลสำเร็จ',
      data: updated,
    });
  } catch (err) {
    console.error('❌ Update Error:', err);
    return NextResponse.json({ message: 'เกิดข้อผิดพลาดระหว่างอัปเดตข้อมูล' }, { status: 500 });
  }
}
