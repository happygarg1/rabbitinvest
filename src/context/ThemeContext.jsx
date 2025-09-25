import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { useAuth } from './AuthContext';

const ThemeContext = createContext(null);

function storageKey(email){
  return email ? `theme_${email}` : 'theme_default';
}

export function ThemeProvider({ children }){
  const { email } = useAuth();
  const [theme, setTheme] = useState('light');

  useEffect(()=>{
    const key = storageKey(email);
    const saved = localStorage.getItem(key);
    const initial = saved || 'light';
    setTheme(initial);
  },[email]);

  useEffect(()=>{
    const root = document.documentElement;
    if (theme === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');
    const key = storageKey(email);
    localStorage.setItem(key, theme);
  },[theme, email]);

  const value = useMemo(()=>({ theme, setTheme, toggle:()=> setTheme(t=> t==='dark'?'light':'dark') }),[theme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(){
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}
