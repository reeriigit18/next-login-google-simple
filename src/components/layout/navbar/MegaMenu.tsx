"use client";
import React, { useState, MouseEvent } from "react";
import { Box, IconButton, Popover, Typography, Button } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";

const MegaMenu: React.FC = () => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const openMenu = (event: MouseEvent<HTMLButtonElement>) => setAnchorEl(event.currentTarget);
  const closeMenu = () => setAnchorEl(null);

  return (
    <>
      <IconButton onClick={openMenu} sx={{ color: "#3f6ad8" }}>
        <MenuIcon />
      </IconButton>

      <Popover open={Boolean(anchorEl)} anchorEl={anchorEl} onClose={closeMenu} anchorOrigin={{ vertical: "bottom", horizontal: "left" }}>
        <Box sx={{ p: 2, minWidth: 200 }}>
          <Typography variant="h6">Mega Menu</Typography>
          <Button onClick={closeMenu}>Close</Button>
        </Box>
      </Popover>
    </>
  );
};

export default MegaMenu;
