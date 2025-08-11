// components/Loading.tsx
import React from 'react';
import CircularProgress from '@mui/material/CircularProgress';
import Box from '@mui/material/Box';
import {useSession} from "next-auth/react";
import { Session } from "next-auth";


interface ExtendedSession extends Session {
    user: {
      name: string;
      email: string;
      image?: string | null;
      role: string;
    };
  }
const Loading: React.FC = () => {
     const { data: session, status } = useSession() as { data: ExtendedSession | null, status: string };
    
    if (session) {
        return (
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              height: '100vh',
            }}
          >
            <CircularProgress size={60} />
          </Box>
        );
      }
};

export default Loading;
