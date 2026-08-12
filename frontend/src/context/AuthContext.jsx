import { createContext, useState, useEffect } from 'react';
import api from '../services/api';
export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      try { setUser(JSON.parse(atob(token.split('.')[1]))); } catch(e) { localStorage.removeItem('token'); }
    }
  }, []);

  const login = async (username, password) => {
    const { data } = await api.post('/auth/login', { username, password });
    localStorage.setItem('token', data.token);
    setUser(JSON.parse(atob(data.token.split('.')[1])));
  };

  const logout = () => { localStorage.removeItem('token'); setUser(null); };
  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
};