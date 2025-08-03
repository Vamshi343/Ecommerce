import { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const login = (email, password) => {
    // ✅ Hardcoded dummy user
    if (email === 'vamshi@example.com' && password === '123456') {
      setUser({ name: 'Vamshi', email });
      return true;
    }
    return false;
  };

  const register = (name, email, password) => {
    // For now, just store
    setUser({ name, email });
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
