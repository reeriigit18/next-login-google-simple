// src/pages/register.tsx
'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/context/AuthContext';
import { Box, Card, CardContent, Divider, Button, Typography } from '@mui/material';
import GoogleSignInButton from './component/GoogleSignInButton';
import TextFieldWithIcon from './component/TextFieldWithIcon';
import ErrorMessage from './component/ErrorMessage';
import { Loader2 } from 'lucide-react';
// import {handler} from '@/app/api/auth/[...nextauth]/route';
const Register = () => {
  const { signInWithGoogle, error } = useAuth();
  const { toast } = useToast();
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [name, setName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError(null);
    setLoading(true);

    if (password !== confirmPassword) {
      setLocalError('Passwords do not match');
      setLoading(false);
      return;
    }

    try {
    //   await signUp(email, password);
    //   toast({
    //     title: 'Registration successful',
    //     description: 'Your account has been created successfully.',
    //   });
      router.push('/login');
    } catch (error) {
      setLocalError((error as Error).message || 'Failed to sign up');
      toast({
        variant: 'destructive',
        title: 'Registration failed',
        description: (error as Error).message || 'Failed to sign up',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setLocalError(null);
    setLoading(true);

    try {
    //   await signInWithGoogle();
    // handler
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

  return (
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
        <Box sx={{ position: 'relative', zIndex: 1, textAlign: 'center', p: 3 }}>
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            Create an Account
          </Typography>
          <Typography variant="body2">
            Sign up to get started with your account.
          </Typography>
        </Box>

        {(error || localError) && <ErrorMessage message={`${error || localError}`} />}

        <CardContent sx={{ position: 'relative', zIndex: 1 }}>
          <GoogleSignInButton handleGoogleSignIn={handleGoogleSignIn} loading={loading} />

          <Divider sx={{ my: 3 }}>
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
              Or continue with email
            </Typography>
          </Divider>

          <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <TextFieldWithIcon label="Name" type="text" value={name} onChange={(e) => setName(e.target.value)} disabled={loading} />
            <TextFieldWithIcon label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} disabled={loading} />
            <TextFieldWithIcon label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} disabled={loading} showPassword={showPassword} onToggleShowPassword={() => setShowPassword(!showPassword)} />
            <TextFieldWithIcon label="Confirm Password" type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} disabled={loading} showPassword={showPassword} onToggleShowPassword={() => setShowPassword(!showPassword)} />

            <Button type="submit" variant="contained" size="large" disabled={loading}>
              {loading ? <Loader2 size={20} className="animate-spin" /> : 'Create Account'}
            </Button>
          </Box>
        </CardContent>
      </Card>
      <Typography sx={{ mt: 3 }} variant="body2" textAlign="center">
        Already have an account?{' '}
        <Link href="/login">
          <Typography variant="body2" component="span" sx={{ fontWeight: 'bold', color: 'primary.main' }}>
            Sign in
          </Typography>
        </Link>
      </Typography>
    </Box>
  );
};

export default Register;
