import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const AuthContext = createContext(null);

const SESSION_KEY = 'session_email';

export function AuthProvider({ children }) {
  const [email, setEmail] = useState(() => localStorage.getItem(SESSION_KEY) || '');

  useEffect(() => {
    if (email) localStorage.setItem(SESSION_KEY, email);
  }, [email]);

  const login = (nextEmail) => {
    setEmail(nextEmail.trim().toLowerCase());
    localStorage.setItem(SESSION_KEY, nextEmail.trim().toLowerCase());
  };

  const logout = () => {
    // Clear only session, keep stored events/reminders
    localStorage.removeItem(SESSION_KEY);
    setEmail('');
  };

  const value = useMemo(() => ({ email, login, logout, isLoggedIn: !!email }), [email]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
