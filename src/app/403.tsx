import React from "react";
import Link from "next/link";

const ForbiddenPage = () => {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>403 - Forbidden</h1>
      <p>คุณไม่มีสิทธิ์เข้าถึงหน้านี้</p>
      <Link href="/">กลับไปหน้าหลัก</Link>
    </div>
  );
};

export default ForbiddenPage;
