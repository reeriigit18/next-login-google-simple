import { getServerSession } from "next-auth/next";
import { authOptions } from "./auth/[...nextauth]/route";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const session = await getServerSession(authOptions); // ดึง session จาก NextAuth.js

  if (session) {
    // ถ้าผู้ใช้ล็อกอินแล้ว
    return NextResponse.json({
      content:
        "This is protected content. You can access this content because you are signed in.",
    });
  } else {
    // ถ้าผู้ใช้ยังไม่ได้ล็อกอิน
    return NextResponse.json(
      {
        error: "You must be signed in to view the protected content on this page.",
      },
      { status: 401 }
    );
  }
}
