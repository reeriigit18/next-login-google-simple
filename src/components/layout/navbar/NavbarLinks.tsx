import React from "react";
import { Box, Button } from "@mui/material";
import Link from "next/link";

const NavbarLinks: React.FC = () => {
  return (
    <Box sx={{ display: "flex", flex: 3, alignItems: "center", gap: 2 }}>
      <Link href="/" passHref>
        <Button color="inherit">Home</Button>
      </Link>
      <Link href="/about" passHref>
        <Button color="inherit">About</Button>
      </Link>
      <Link href="/store/dashboard" passHref>
        <Button color="inherit">Dashboard</Button>
      </Link>
    </Box>
  );
};

export default NavbarLinks;
