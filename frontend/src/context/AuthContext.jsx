import { createContext, useEffect, useState } from 'react';
import api from '../services/api';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('finance_user') || 'null'));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('finance_token');
    if (!token) { setLoading(false); return; }
    api.get('/auth/me').then(({ data }) => setUser(data.data)).catch(() => logout()).finally(() => setLoading(false));
  }, []);

  function storeSession(payload) {
    localStorage.setItem('finance_token', payload.token);
    localStorage.setItem('finance_user', JSON.stringify(payload.user));
    setUser(payload.user);
  }

  function logout() {
    localStorage.removeItem('finance_token');
    localStorage.removeItem('finance_user');
    setUser(null);
  }

  async function login(credentials) {
    const { data } = await api.post('/auth/login', credentials);
    storeSession(data.data);
  }

  async function register(details) {
    const { data } = await api.post('/auth/register', details);
    storeSession(data.data);
  }

  return <AuthContext.Provider value={{ user, loading, login, register, logout }}>{children}</AuthContext.Provider>;
}
