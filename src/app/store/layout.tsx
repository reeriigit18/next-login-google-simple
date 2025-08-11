"use client";

import React, { useState, useEffect } from "react";
import {
  Box,
  CssBaseline,
  IconButton,
  LinearProgress,
  useMediaQuery,
} from "@mui/material";
import { Menu as MenuIcon } from "@mui/icons-material";
import { usePathname } from "next/navigation"; // ✅ import usePathname
import { Navbar } from "@/components/layout/navbar";
import Footer from "@/components/layout/Footer";
import Sidebar from "@/components/layout/sidebar/Sidebar";
import Header from "@/components/layout/header/Header";
import HeaderPage from "@/components/layout/page/HeaderPage";

export default function StoreLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const isMobile = useMediaQuery("(max-width: 600px)");
  const pathname = usePathname(); // ✅ Get current path
  const [loading, setLoading] = useState(false); 

  useEffect(() => {
    setSidebarOpen(!isMobile);
  }, [isMobile]);

   useEffect(() => {
      setLoading(true);
      const timeout = setTimeout(() => setLoading(false), 500); // จำลอง delay
      return () => clearTimeout(timeout);
    }, [pathname]); // เรียกทุกครั้งที่เปลี่ยน path

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  // ✅ Convert path to readable page name
  const formatPath = (path: string) => {
    if (path === "/") return "Home";
    const segments = path.split("/").filter(Boolean);
    return segments
      .map((seg) => seg.charAt(0).toUpperCase() + seg.slice(1))
      .join(" / ");
  };

  const pageName = formatPath(`${pathname}`); // ✅ Format page name from path

  return (
    <>
      <CssBaseline />
      <Box
        sx={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1200,
        }}
      >
        <Header />
        {loading && <LinearProgress />} 
        <IconButton
          sx={{
            position: "fixed",
            top: "5px",
            left: "20px",
            zIndex: 1300,
            display: { xs: "block", sm: "none" },
          }}
          onClick={toggleSidebar}
        >
          <MenuIcon />
        </IconButton>
      </Box>

      <Box
        component="main"
        sx={{
          display: "flex",
          flexDirection: "row",
          backgroundColor: "#f4f6f9",
          marginTop: "60px",
          height: "100vh",
        }}
      >
        <Box
          sx={{
            position: "fixed",
            top: "60px",
            left: 0,
            bottom: 0,
            width: "280px",
            zIndex: 1100,
            backgroundColor: "#fff",
            overflowY: "auto",
            transition: "transform 0.3s ease, opacity 0.3s ease",
            transform: sidebarOpen ? "translateX(0)" : "translateX(-100%)",
            opacity: sidebarOpen ? 1 : 0,
          }}
        >
          <Sidebar />
        </Box>

        <Box
          component="section"
          sx={{
            flexGrow: 1,
            marginLeft: { xs: "0", sm: "280px" },
            padding: 2,
          }}
        >
          {/* ✅ Auto-filled page name */}
          <HeaderPage pageName={pageName} />
          {!loading && children}
          <Footer />
        </Box>
      </Box>
    </>
  );
}
