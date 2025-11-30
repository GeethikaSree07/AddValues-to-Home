import React, { createContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('pve_user')) || null;
    } catch { return null; }
  });

  useEffect(() => {
    localStorage.setItem('pve_user', JSON.stringify(user));
  }, [user]);

  const login = (email) => setUser({ email, loggedAt: new Date().toISOString() });
  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export default AuthContext;
