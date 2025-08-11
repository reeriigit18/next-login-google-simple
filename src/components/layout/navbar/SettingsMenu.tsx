"use client";

import React, { useState, MouseEvent } from "react";
import { Box, IconButton, Popover, Typography, Button } from "@mui/material";
import SettingsIcon from "@mui/icons-material/Settings";

const SettingsMenu: React.FC = () => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const openSettings = (event: MouseEvent<HTMLButtonElement>) => setAnchorEl(event.currentTarget);
  const closeSettings = () => setAnchorEl(null);

  return (
    <>
      <IconButton onClick={openSettings} sx={{ color: "#3f6ad8" }}>
        <SettingsIcon />
      </IconButton>

      <Popover open={Boolean(anchorEl)} anchorEl={anchorEl} onClose={closeSettings} anchorOrigin={{ vertical: "bottom", horizontal: "left" }}>
        <Box sx={{ p: 2, minWidth: 200 }}>
          <Typography variant="h6">Settings</Typography>
          <Button onClick={closeSettings}>Close</Button>
        </Box>
      </Popover>
    </>
  );
};

export default SettingsMenu;
