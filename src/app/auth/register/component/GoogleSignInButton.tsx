// src/components/GoogleSignInButton.tsx
import React from 'react';
import { CircularProgress, Button } from '@mui/material';
import Image from 'next/image';
import googleLogo from '@/assets/images/logogoogle.png';

interface GoogleSignInButtonProps {
  handleGoogleSignIn: () => void;
  loading: boolean;
}

const GoogleSignInButton: React.FC<GoogleSignInButtonProps> = ({ handleGoogleSignIn, loading }) => {
  return (
    <Button
      variant="outlined"
      onClick={handleGoogleSignIn}
      disabled={loading}
      fullWidth
      sx={{
        py: 1.5,
        backgroundColor: '#fff',
        border: '1px solid #ccc',
        boxShadow: 1,
        '&:hover': {
          backgroundColor: '#f9f9f9',
        },
      }}
      startIcon={
        loading ? (
          <CircularProgress size={20} />
        ) : (
          <Image src={googleLogo} width={15} height={15} alt="Google Logo" />
        )
      }
    >
      Sign up with Google
    </Button>
  );
};

export default GoogleSignInButton;
