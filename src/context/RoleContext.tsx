// contexts/AuthContext.tsx
import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { Session } from 'next-auth';

interface RoleContextType {
  role: string;
  setRole: (role: string) => void;
}

interface ExtendedSession extends Session {
  user: {
    name: string;
    email: string;
    image?: string | null;
    role: string;
  };
}

const AuthContext = createContext<RoleContextType | undefined>(undefined);

export const RoleProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { data: session, status } = useSession() as { data: ExtendedSession | null, status: string };
  const [role, setRole] = useState<string>(''); // Default role

  useEffect(() => {
    if (session?.user?.role) {
      setRole(session.user.role);
    }
  }, [session]);

  return (
    <AuthContext.Provider value={{ role, setRole }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useRole = (): RoleContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useRole must be used within a RoleProvider');
  }
  return context;
};
