import { NextResponse } from 'next/server';
import { getToken } from 'next-auth/jwt';
import type { NextRequest } from 'next/server';

export async function GET(req: NextRequest) {
  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });

  if (!token) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  // ✅ สถานะของร้านค้า พร้อมโลโก้
  const storeStatuses = [
    {
      id: 1,
      storeStatusName: 'เปิดให้บริการ',
      logo: 'open.png',
    },
    {
      id: 2,
      storeStatusName: 'ปิดปรับปรุง',
      logo: 'maintenance.png',
    },
    {
      id: 3,
      storeStatusName: 'เปิดเฉพาะวันหยุด',
      logo: 'holiday.png',
    },
    {
      id: 4,
      storeStatusName: 'เปิดแบบทดลอง',
      logo: 'trial.png',
    },
    {
      id: 5,
      storeStatusName: 'กำลังจะเปิด',
      logo: 'coming-soon.png',
    },
  ];

  return NextResponse.json(storeStatuses);
}
