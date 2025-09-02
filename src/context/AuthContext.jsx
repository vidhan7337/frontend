import { createContext, useState, useEffect } from "react";
import api from "../api";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check login status on app load
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const { data } = await api.get("/auth/me"); // backend should return { user }
        setUser(data.user);
      } catch (err) {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    checkAuth();
  }, []);

  const login = async (email, password) => {
    try {
      const { data } = await api.post("/auth/login", { email, password });
      setUser(data.name); // token is already in cookie
      return true;
    } catch (err) {
      return false;
    }
  };

  const register = async (username, email, password) => {
    try {
      const { data } = await api.post("/auth/register", { name:username, email, password });
      setUser(data.name); // backend sets cookie
      return true;
    } catch (err) {
      return false;
    }
  };

  const logout = async () => {
    try {
      await api.post("/auth/logout"); // backend should clear cookie
    } catch (err) {
      console.error("Logout failed", err);
    }
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
