'use client';

import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import {  signIn as nextAuthSignIn, signOut as nextAuthSignOut } from 'next-auth/react';

interface SimpleUser {
  id:string;
  email: string;
  name: string;
  image: string;

}

interface AuthContextType {
  user: SimpleUser | null;
  signIn: (email: string, password: string) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  signOut: () => void;
  error: string | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  // const { data: session } = useSession();
  const [user, setUser] = useState<SimpleUser | null>(null);
  const [error, setError] = useState<string | null>(null);

  // useEffect(() => {
  //   if (session?.user) {
  //     const { email, name } = session.user as any; // You may cast this properly if you have types
  //     if (email && name) {
  //       setUser({ email, name });
  //     }
  //   } else {
  //     setUser(null);
  //   }
  // }, [session]);

  const signIn = async (email: string, password: string) => {
    try {
      const res = await nextAuthSignIn('credentials', {
        redirect: false,
        email,
        password,
      });

      if (res?.error) {
        setError(res.error);
      } else {
        setError(null);
      }
    } catch (err) {
      setError('Login failed');
    }
  };

  const signInWithGoogle = async () => {
    try {
      await nextAuthSignIn('google');
      setError(null);
    } catch (err) {
      setError('Google sign-in failed');
    }
  };

  const signOut = () => {
    nextAuthSignOut();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, signIn, signInWithGoogle, signOut, error }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
