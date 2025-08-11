"use client";

import React from "react";
import { SessionProvider } from "next-auth/react";
import Header from "@/components/layout/header/Header";
import Footer from "@/components/layout/Footer";

export default function UserLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      
      <SessionProvider>
      <Header/>
        <main className="flex-1 p-4">{children}</main>
      <Footer/>
      </SessionProvider>
    </div>
  );
}
