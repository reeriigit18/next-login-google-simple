'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Box, IconButton, Popover, Typography } from '@mui/material';
import { Settings } from '@mui/icons-material';

const SettingsIconWithPopup = () => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const router = useRouter(); // ✅ ใช้ router จาก next/navigation

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);
  const id = open ? 'settings-popover' : undefined;

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
      <IconButton color="inherit" onClick={handleClick}>
        <Settings />
      </IconButton>

      <Popover
        id={id}
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
        PaperProps={{
          sx: { p: 2, minWidth: 200 },
        }}
      >
        <Typography variant="subtitle1" gutterBottom>
          ตั้งค่า
        </Typography>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
          <Typography
            variant="body2"
            sx={{ cursor: 'pointer' }}
            onClick={() => {
              handleClose();
              router.push('/store/register');
            }}
          >
            เปิดร้านค้่า
          </Typography>
          <Typography
            variant="body2"
            sx={{ cursor: 'pointer' }}
            onClick={() => {
              handleClose();
              router.push('/auth/logout'); // 👈 เปลี่ยนไปตามหน้า logout ของคุณ
            }}
          >
            ออกจากระบบ
          </Typography>
        </Box>
      </Popover>
    </Box>
  );
};

export default SettingsIconWithPopup;
