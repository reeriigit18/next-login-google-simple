// app/api/storeStyles/route.ts
import { NextResponse } from 'next/server';
import { getToken } from 'next-auth/jwt';
import type { NextRequest } from 'next/server';

export async function GET(req: NextRequest) {
  // ดึง token จาก request
  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
  
  // ถ้าไม่มี token ให้ส่ง Unauthorized กลับ
  if (!token) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  // ถ้ามี token แล้วค่อยส่งข้อมูล
  const storeStyles = [
    {
      id: 1,
      storeStyleName: 'มินิมอล',
      logo: 'minimal.png',
    },
    {
      id: 2,
      storeStyleName: 'ลอฟท์',
      logo: 'loft.png',
    },
    {
      id: 3,
      storeStyleName: 'วินเทจ',
      logo: 'vintage.png',
    },
    {
      id: 4,
      storeStyleName: 'โมเดิร์น',
      logo: 'modern.png',
    },
    {
      id: 5,
      storeStyleName: 'ธรรมชาติ',
      logo: 'natural.png',
    },
    {
      id: 6,
      storeStyleName: 'ญี่ปุ่น',
      logo: 'japanese.png',
    },
    {
      id: 7,
      storeStyleName: 'เกาหลี',
      logo: 'korean.png',
    },
    {
      id: 8,
      storeStyleName: 'ไทยดั้งเดิม',
      logo: 'thai.png',
    },
    {
      id: 9,
      storeStyleName: 'คลาสสิก',
      logo: 'classic.png',
    },
  ];

  return NextResponse.json(storeStyles);
}
