"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { useRole } from "@/context/RoleContext";
import { LinearProgress } from "@mui/material";

export default function RoleBasedRouting({ children }: { children: React.ReactNode }) {
    const { role } = useRole();
    const pathname = usePathname();
    const router = useRouter();

    useEffect(() => {
        // ถ้ายังโหลด role อยู่ — ยังไม่ทำอะไร
        if (role === null) {
            return
        };

        // ถ้าไม่มี role หลังจากโหลดเสร็จ ให้ redirect ไป login
        if (!role) {
            // router.replace(`/auth/login?redirect=${pathname}`);
            return;
        }

        // 🔒 จำกัดสิทธิ์ตาม role
        if (pathname?.startsWith("/admin") && role !== "admin") {
            router.replace("/unauthorized");
            return;
        }

        if (pathname?.startsWith("/store/") && role !== "store") {
            router.replace("/unauthorized");
            return;
        }

        // ถ้าหากเป็น path /store (ไม่ใช่ /store/xxx) ให้เข้าได้
        if (pathname === "/store") {
            return;
        }

        // ถ้า path คือ '/' ให้ไปที่ '/user'
        if (pathname === "/") {
            router.replace("/user");
        }
    }, [role, pathname, router]);

    // ยังโหลด role อยู่ — แสดงสถานะโหลดก่อน
    if (role === null) {
        return <LinearProgress />;
    }

    return <>{children}</>;
}
