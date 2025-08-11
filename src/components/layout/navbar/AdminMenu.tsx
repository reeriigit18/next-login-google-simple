import React, { useState, MouseEvent } from "react";
import { IconButton, Popover, Box, Typography, Button } from "@mui/material";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";

const AdminMenu: React.FC = () => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const openMenu = (event: MouseEvent<HTMLButtonElement>) => setAnchorEl(event.currentTarget);
  const closeMenu = () => setAnchorEl(null);

  return (
    <>
      <IconButton onClick={openMenu} sx={{ color: "#d32f2f" }}>
        <AdminPanelSettingsIcon />
      </IconButton>

      <Popover open={Boolean(anchorEl)} anchorEl={anchorEl} onClose={closeMenu} anchorOrigin={{ vertical: "bottom", horizontal: "left" }}>
        <Box sx={{ p: 2, minWidth: 200 }}>
          <Typography variant="h6">Admin Panel</Typography>
          <Button onClick={closeMenu}>Close</Button>
        </Box>
      </Popover>
    </>
  );
};

export default AdminMenu;
