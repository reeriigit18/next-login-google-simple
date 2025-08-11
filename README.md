This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Stucture folder
/src
  ├── app/                     # โฟลเดอร์หลักของ Next.js (ใช้ App Router)<br>
  │   ├── layout.tsx           # Layout หลัก<br>
  │   ├── page.tsx             # หน้าแรก (Home)<br>
  │   ├── user/                # Layout & หน้าสำหรับผู้ใช้ทั่วไป<br>
  │   │   ├── layout.tsx       # Layout ของ User (ไม่มี Sidebar)<br>
  │   │   ├── page.tsx         # หน้า Dashboard ของ User<br>
  │   ├── store/               # Layout & หน้าสำหรับเจ้าของร้านค้า<br>
  │   │   ├── layout.tsx       # Layout ของ Store (มี Sidebar)<br>
  │   │   ├── dashboard/       # หน้าหลักของร้านค้า<br>
  │   │   │   ├── page.tsx     <br>
  │   ├── auth/                # โฟลเดอร์สำหรับ Authentication<br>
  │   │   ├── login/           # หน้า Login<br>
  │   │   │   ├── page.tsx    <br>
  │   │   ├── register/        # หน้า Register<br>
  │   │   │   ├── page.tsx    <br>
  │   │   ├── forgot-password/ # หน้า Forgot Password<br>
  │   │   │   ├── page.tsx    <br>
  │   ├── api/                 # API Routes ของ Next.js (ใช้ Prisma)<br>
  │   │   ├── auth/            # API สำหรับ Authentication<br>
  │   │   │   ├── route.ts     # API Login/Register<br>
  │   │   ├── products/        # API จัดการสินค้า<br>
  │   │   │   ├── route.ts     # API เพิ่ม/ดึงสินค้าทั้งหมด<br>
  │   │   │   ├── [id]/route.ts # API ดึง/แก้ไข/ลบสินค้าตาม ID<br>
  │   │   ├── orders/          # API จัดการคำสั่งซื้อ<br>
  │   │   │   ├── route.ts    <br>
  ├── components/               # โฟลเดอร์สำหรับ Component ที่ใช้ซ้ำ<br>
  │   ├── Header.tsx            # Header ใช้ร่วมกัน<br>
  │   ├── Footer.tsx            # Footer ใช้ร่วมกัน<br>
  │   ├── Sidebar.tsx           # Sidebar สำหรับ Store<br>
  │   ├── ProductCard.tsx       # การ์ดแสดงสินค้า<br>
  ├── styles/                   # ไฟล์ CSS/Tailwind<br>
  │   ├── globals.css           # Global Styles<br>
  ├── prisma/                   # โฟลเดอร์ Prisma<br>
  │   ├── schema.prisma         # ไฟล์ Schema ของฐานข้อมูล<br>
  │   ├── migrations/           # โฟลเดอร์เก็บ Migration<br>
  ├── public/                   # เก็บไฟล์ Static เช่น รูปภาพ, โลโก้<br>
  ├── utils/                    # โฟลเดอร์สำหรับ Utility Functions<br>
  │   ├── auth.ts               # จัดการ Auth Middleware<br>
  │   ├── formatDate.ts         # จัดการวันที่<br>
  ├── middleware.ts             # โฟลเดอร์สำหรับ Utility 
  ├── .env                      # ไฟล์เก็บตัวแปรแวดล้อม (Database URL)<br>
  ├── next.config.js            # ค่าคอนฟิกของ Next.js<br>
  ├── package.json              # รายการ Dependencies<br>
  ├── tsconfig.json             # ค่าคอนฟิก TypeScript<br>
