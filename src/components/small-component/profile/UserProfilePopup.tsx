'use client';

import React from 'react';
import {
  Popover,
  Typography,
  Box,
  Avatar,
  IconButton,
  Button
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

interface UserProfilePopupProps {
  anchorEl: HTMLElement | null;
  onClose: () => void;
  signOut: () => void;
  user: {
    name?: string | null;
    email?: string | null;
    image?: string | null;
  };
}

const UserProfilePopup: React.FC<UserProfilePopupProps> = ({ anchorEl, onClose, user,signOut }) => {
  const open = Boolean(anchorEl);
  const id = open ? 'user-profile-popover' : undefined;

  return (
    <Popover
      id={id}
      open={open}
      anchorEl={anchorEl}
      onClose={onClose}
      anchorOrigin={{
        vertical: 'bottom',
        horizontal: 'right',
      }}
      transformOrigin={{
        vertical: 'top',
        horizontal: 'right',
      }}
      PaperProps={{
        sx: {
          p: 2,
          width: 250,
        }
      }}
    >
      <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
        <IconButton onClick={onClose}>
          <CloseIcon fontSize="small" />
        </IconButton>
      </Box>

      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 }}>
        <Avatar src={user.image || ''} sx={{ width: 80, height: 80 }} />
        <Typography variant="h6">{user.name || 'No Name'}</Typography>
        <Typography variant="body2" color="text.secondary">{user.email}</Typography>
      </Box>
      <Button
            variant="contained"
            color="secondary"
            onClick={() => signOut()}
          >
            Sign Out
          </Button>
    </Popover>
  );
};

export default UserProfilePopup;
