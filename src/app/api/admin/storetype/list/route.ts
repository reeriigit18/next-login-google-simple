// pages/api/storeTypes.ts
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma/prisma'; // เชื่อมต่อกับ Prisma

export async function GET() {
  try {
    // ดึงข้อมูลประเภทของร้านจาก Prisma
    const storeTypes = await prisma.storeType.findMany();

    // ส่งข้อมูล storeType (ไม่รวมรูป) กลับไปยัง client
    return NextResponse.json(storeTypes);
  } catch (error) {
    console.error('เกิดข้อผิดพลาดในการดึงข้อมูล:', error);
    return NextResponse.json(
      { error: 'เกิดข้อผิดพลาดในการดึงข้อมูลจากฐานข้อมูล' },
      { status: 500 }
    );
  }
}
