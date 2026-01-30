import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { supabase } from '@/integrations/supabase/client';

interface AdminAuthContextType {
  adminEmail: string | null;
  isAdminAuthenticated: boolean;
  login: (email: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  isLoading: boolean;
}

const AdminAuthContext = createContext<AdminAuthContextType | undefined>(undefined);

const ALLOWED_EMAILS = ['gomesshekinah@gmail.com', 'lubatechnology@gmail.com'];

export const AdminAuthProvider = ({ children }: { children: ReactNode }) => {
  const [adminEmail, setAdminEmail] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedEmail = sessionStorage.getItem('adminEmail');
    if (storedEmail && ALLOWED_EMAILS.includes(storedEmail.toLowerCase())) {
      setAdminEmail(storedEmail);
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string): Promise<{ success: boolean; error?: string }> => {
    const normalizedEmail = email.toLowerCase().trim();
    
    if (!ALLOWED_EMAILS.includes(normalizedEmail)) {
      return { success: false, error: 'Email não autorizado' };
    }

    // Verify email exists in database
    const { data, error } = await supabase
      .from('admin_emails')
      .select('email')
      .eq('email', normalizedEmail)
      .maybeSingle();

    if (error || !data) {
      return { success: false, error: 'Email não encontrado no sistema' };
    }

    sessionStorage.setItem('adminEmail', normalizedEmail);
    setAdminEmail(normalizedEmail);
    return { success: true };
  };

  const logout = () => {
    sessionStorage.removeItem('adminEmail');
    setAdminEmail(null);
  };

  return (
    <AdminAuthContext.Provider
      value={{
        adminEmail,
        isAdminAuthenticated: !!adminEmail,
        login,
        logout,
        isLoading,
      }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
};

export const useAdminAuth = () => {
  const context = useContext(AdminAuthContext);
  if (context === undefined) {
    throw new Error('useAdminAuth must be used within an AdminAuthProvider');
  }
  return context;
};
