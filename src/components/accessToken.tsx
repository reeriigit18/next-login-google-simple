import { useSession, signIn, signOut } from "next-auth/react";
import { Session } from "next-auth";

// กำหนดประเภทของ session ให้กับ useSession
interface SessionData extends Session {
    accessToken?: string;  // เพิ่มฟิลด์ที่คุณต้องการให้เข้าถึงใน session
  }
export default function Component() {
  const { data, status } = useSession();  // ใช้ useSession เพื่อดึงข้อมูล session

  if (status === "loading") {
    return <div>Loading...</div>;  // กรณีที่ยังโหลด session
  }

  // เช็คว่า data มีค่าไหม และมี accessToken
  const accessToken = (data as SessionData)?.accessToken;

  return (
    <div>
      {accessToken ? (
        <div>Access Token: {accessToken}</div>  // ถ้ามี accessToken
      ) : (
        <div>No access token found.</div>  // ถ้าไม่มี accessToken
      )}
    </div>
  );
}
