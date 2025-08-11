"use client";
import React, { useState, MouseEvent } from "react";
import { Box, TextField, IconButton } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import SettingsIcon from "@mui/icons-material/Settings";
import MegaMenu from "./MegaMenu";
import SettingsMenu from "./SettingsMenu";

const NavbarActions: React.FC = () => {
  return (
    <Box sx={{ display: "flex", flex: 10, gap: 2, justifyContent: "flex-start", alignItems: "center", padding: "5px" }}>
      <TextField variant="outlined" size="small" sx={{ width: "300px" }} placeholder="Search" />
      <MegaMenu />
      <SettingsMenu />
    </Box>
  );
};

export default NavbarActions;
