'use client';

import { Box, Button } from '@mui/material';
import { useState } from 'react';
import { signOut } from 'next-auth/react';
import UserProfilePopup from './UserProfilePopup';
import profileImage from '@/assets/images/profile.png';

const HeaderUserInfo = ({ session, router }: any) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleAvatarClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const imageSrc = session?.user?.image || profileImage;

  return (
    <>
      {session?.user?.email ? (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          {/* ✅ แสดงรูปเสมอ ถ้าไม่มี image ก็ใช้ fallback */}
          <img
            src={imageSrc}
            alt="Profile"
            style={{ width: '40px', height: '40px', borderRadius: '50%', cursor: 'pointer' }}
            onClick={handleAvatarClick}
          />

          <span
            style={{
              maxWidth: '70px',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
              display: 'inline-block',
            }}
          >
            {session.user.email}
          </span>
        </Box>
      ) : (
        <Button
          variant="contained"
          color="primary"
          onClick={() => router.push("/auth/login")}
        >
          Sign In
        </Button>
      )}

      {/* Popup แสดงรายละเอียดผู้ใช้ */}
      <UserProfilePopup
        signOut={signOut}
        anchorEl={anchorEl}
        onClose={handleClose}
        user={session?.user || {}}
      />
    </>
  );
};

export default HeaderUserInfo;
