"use client";
// app/layout.tsx หรือ _app.tsx

import { SessionProvider } from "next-auth/react"; // นำเข้า SessionProvider
import Header from "@/components/layout/header/Header";
import Footer from "@/components/layout/Footer";
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <div className="min-h-screen flex flex-col">
        {/* <Navbar/> */}
        <Header />
        <main className="flex-1 p-4">{children}</main>
        <Footer />
      </div>
    </SessionProvider>
  );
}
