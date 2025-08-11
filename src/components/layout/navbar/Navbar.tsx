"use client"; // ใช้บน Client Side

import { AppBar, Toolbar, Box } from "@mui/material";
import NavbarLogo from "./NavbarLogo";
import NavbarActions from "./NavbarActions";
import NavbarLinks from "./NavbarLinks";

const Navbar: React.FC = () => {
  return (
    <AppBar position="sticky" sx={{ backgroundColor: "#fff", height: "60px" }}>
      <Toolbar>
        <Box sx={{ display: "flex", alignItems: "center", width: "100%" }}>
          <NavbarLogo />
          <NavbarActions />
          <NavbarLinks />
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
