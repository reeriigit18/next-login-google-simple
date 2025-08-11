import React from "react";
import { Box, IconButton, Typography } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import Image from "next/image";
import Link from "next/link"; // ✅ ใช้ next/link แทน react-router-dom
import logoImage from "@/assets/images/logoupromotion.png";

const NavbarLogo: React.FC = () => {
  return (
    <Box height={50} sx={{ flex: 2, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      {/* ✅ ถ้าอยากใช้ Logo ด้วย Image component */}
      {/* <Image src={logoImage} alt="Logo" height={50} width={120} style={{ marginRight: "10px" }} /> */}

      {/* ✅ ใช้ Next.js Link แทน react-router-dom Link */}
      <Link href="/" style={{ textDecoration: "none" }}>
        <Typography
          variant="h6"
          sx={{
            fontWeight: 700,
            color: "primary.main",
            letterSpacing: "-0.5px",
          }}
        >
          OrderEase
        </Typography>
      </Link>

      <IconButton edge="start" aria-label="menu">
        <MenuIcon style={{ color: "#3f6ad8" }} />
      </IconButton>
    </Box>
  );
};

export default NavbarLogo;
