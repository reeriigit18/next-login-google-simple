'use client';

import React, { useState ,useEffect} from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/context/AuthContext';
import Image from 'next/image'
import { Eye, EyeOff, Loader2, Mail, Lock, LogIn } from 'lucide-react';
import googleLogo from '@/assets/images/logogoogle.png'; 
import {useSession, signIn} from "next-auth/react"
import {
  CardContent,
  Card,
  Box,
  Button,
  Typography,
  TextField,
  IconButton,
  Divider,
  CircularProgress,
  LinearProgress,
} from '@mui/material';
import { Session } from "next-auth";
import Loading from '@/components/Loading';


interface ExtendedSession extends Session {
    user: {
      name: string;
      email: string;
      image?: string | null;
      role: string;
    };
  }
const Login = () => {
  const { signInWithGoogle, error } = useAuth();
  const { toast } = useToast();
  const router = useRouter();
  const { data: session, status } = useSession() as { data: ExtendedSession | null, status: string };

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError(null);
    setLoading(true);

    try {
      // await signIn(email, password);
      toast({
        title: 'Login successful',
        description: 'You have been logged in successfully.',
      });
      router.push('/dashboard');
    } catch (error) {
      setLocalError((error as Error).message || 'Failed to sign in');
      toast({
        variant: 'destructive',
        title: 'Login failed',
        description: (error as Error).message || 'Failed to sign in',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setLocalError(null);
    setLoading(true);

    try {
      await signInWithGoogle();
      toast({
        title: 'Google login successful',
        description: 'You have been logged in with Google successfully.',
      });
      router.push('/dashboard');
    } catch (error) {
      setLocalError((error as Error).message || 'Failed to sign in with Google');
      toast({
        variant: 'destructive',
        title: 'Google login failed',
        description: (error as Error).message || 'Failed to sign in with Google',
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (session?.user.role=='admin') {
      router.push('/admin/'); // หรือเปลี่ยนเป็น '/' ถ้าอยากให้ไปหน้าหลัก
    }else if (session?.user.role=='store') {
      router.push('/store/dashboard'); // หรือเปลี่ยนเป็น '/' ถ้าอยากให้ไปหน้าหลัก
    }else if (session?.user.role=='user') {
      router.push('/user'); // หรือเปลี่ยนเป็น '/' ถ้าอยากให้ไปหน้าหลัก
    }else if (session?.user.role=='') {
      router.push('/user'); // หรือเปลี่ยนเป็น '/' ถ้าอยากให้ไปหน้าหลัก
    }
  }, [session, router]);
  
  if (session) {
    return (
      <LinearProgress/>
    );
  }

  return (
    <>
    {/* <Loading/> */}
    <Box
      sx={{
        maxWidth: 450,
        mx: 'auto',
        px: 2,
        py: { xs: 8, md: 10 },
      }}
    >
      <Card sx={{ position: 'relative', overflow: 'hidden', boxShadow: 6 }}>
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to bottom right, #dbeafe, #f0f9ff)',
            opacity: 0.4,
            zIndex: 0,
          }}
        />
        {/* CardHeader replacement */}
        <Box sx={{ position: 'relative', zIndex: 1, textAlign: 'center', p: 3 }}>
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            Welcome back
          </Typography>
          <Typography variant="body2">
            Sign in to your account to continue
          </Typography>
        </Box>

        {(error || localError) && (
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
              {error || localError}
            </Box>
          </Box>
        )}

        <CardContent sx={{ position: 'relative', zIndex: 1 }}>
          <Button
            variant="outlined"
            onClick={()=>signIn()}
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
                <Image
                src={googleLogo}
                width={15}
                height={15}
                alt="Picture of the author"
              />
              )
            }
          >
            Sign in with Google
          </Button>

          <Divider sx={{ my: 3 }}>
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
              Or continue with email
            </Typography>
          </Divider>

          <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <TextField
              label="Email"
              type="email"
              sx={{background:'#fff'}}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
              required
              fullWidth
              InputProps={{
                startAdornment: (
                  <Mail style={{ marginRight: 8 }} size={20} color="#888"  />
                ),
              }}
            />

            <Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                <Typography  variant="body2" fontWeight="medium">
                  Password
                </Typography>
                <Link href="/forgot-password" passHref>
                  <Typography
                  
                    variant="body2"
                    sx={{
                      color: 'primary.main',
                      textDecoration: 'none',
                      '&:hover': { textDecoration: 'underline' },
                    }}
                  >
                    Forgot password?
                  </Typography>
                </Link>
              </Box>
              <TextField
              sx={{background:'#fff'}}
                label=""
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={loading}
                required
                fullWidth
                placeholder="••••••••"
                InputProps={{
                  startAdornment: (
                    <Lock style={{ marginRight: 8 }} size={20} color="#888" />
                  ),
                  endAdornment: (
                    <IconButton
                      onClick={() => setShowPassword(!showPassword)}
                      edge="end"
                      size="small"
                    >
                      {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </IconButton>
                  ),
                }}
              />
            </Box>

            <Button
              type="submit"
              fullWidth
              disabled={loading}
              variant="contained"
              sx={{ py: 1.5 }}
              startIcon={loading ? <Loader2 className="animate-spin" /> : <LogIn />}
            >
              Sign In
            </Button>
          </Box>
        </CardContent>

        {/* CardFooter replacement */}
        <Box
          sx={{
            textAlign: 'center',
            py: 2,
            zIndex: 1,
            position: 'relative',
            width: '100%',
          }}
        >
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Don&apos;t have an account?{' '}
            <Link href="/signup" passHref>
              <Typography
                component="span"
                sx={{
                  color: 'primary.main',
                  fontWeight: 500,
                  textDecoration: 'none',
                  cursor: 'pointer',
                  '&:hover': { textDecoration: 'underline' },
                }}
              >
                Sign up
              </Typography>
            </Link>
          </Typography>
        </Box>
      </Card>
    </Box>
    </>
  );
};

export default Login;
