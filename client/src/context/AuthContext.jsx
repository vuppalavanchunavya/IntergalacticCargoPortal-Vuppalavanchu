/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => window.localStorage.getItem('token'));
  const [user, setUser] = useState(() => {
    const raw = window.localStorage.getItem('user');
    return raw ? JSON.parse(raw) : null;
  });

  const navigate = useNavigate();

  function clearAuth() {
    window.localStorage.removeItem('token');
    window.localStorage.removeItem('user');
    setToken(null);
    setUser(null);
  }

  useEffect(() => {
    function handleForceLogout() {
      clearAuth();
      navigate('/login', { replace: true });
    }
    window.addEventListener('auth:logout', handleForceLogout);
    return () => window.removeEventListener('auth:logout', handleForceLogout);
  }, [navigate]);

  const value = useMemo(() => {
    return {
      token,
      user,
      isAuthenticated: Boolean(token && user),
      login: (authPayload) => {
        window.localStorage.setItem('token', authPayload.token);
        window.localStorage.setItem('user', JSON.stringify(authPayload.user));
        setToken(authPayload.token);
        setUser(authPayload.user);
      },
      logout: clearAuth,
    };
  }, [token, user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
  return ctx;
}
