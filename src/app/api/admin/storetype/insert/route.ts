// /app/api/admin/storetype/create/route.ts

import { NextResponse, NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma/prisma';
import { verifyToken, isAdmin } from '@/lib/auth/auth';
import { uploadLogoToStorage } from '@/lib/firebase/storage/storetype'; // ✅ เรียกใช้ฟังก์ชันที่แยกไว้

export async function POST(req: NextRequest) {
  const user = await verifyToken(req);
  if (!isAdmin(user)) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  const formData = await req.formData();
  const storeTypeName = formData.get('storeTypeName');
  const logo = formData.get('logo');

  if (!storeTypeName || !logo || typeof storeTypeName !== 'string' || !(logo instanceof File)) {
    return NextResponse.json({ message: 'ข้อมูลไม่ครบ' }, { status: 400 });
  }

  try {
    // ✅ ใช้ฟังก์ชันที่แยกไว้ในการอัปโหลด
    const filename = await uploadLogoToStorage(logo, `storetypes`);

    const newStoreType = await prisma.storeType.create({
      data: {
        storeTypeName,
        logo: filename,
      },
    });

    return NextResponse.json({
      message: 'บันทึกข้อมูลสำเร็จ',
      data: newStoreType,
    });
  } catch (error) {
    console.error('Upload Error:', error);
    return NextResponse.json({ message: 'เกิดข้อผิดพลาดระหว่างอัปโหลด' }, { status: 500 });
  }
}
