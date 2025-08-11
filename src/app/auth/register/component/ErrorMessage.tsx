// src/components/ErrorMessage.tsx
import React from 'react';
import { Box } from '@mui/material';

interface ErrorMessageProps {
  message?: string;
}

const ErrorMessage: React.FC<ErrorMessageProps> = ({ message }) => {
  return (
    <Box sx={{ px: 3, mb: 2 }}>
      <Box
        sx={{
          backgroundColor: '#fddede',
          color: '#b71c1c',
          px: 2,
          py: 1.5,
          borderRadius: 1,
          fontSize: 14,
        }}
      >
        {message}
      </Box>
    </Box>
  );
};

export default ErrorMessage;
