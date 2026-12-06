import { createContext, useContext, useState } from "react";
import { api, setAuthToken } from "../services/api.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);

  const applySession = (nextToken, nextUser) => {
    setAuthToken(nextToken);
    setToken(nextToken);
    setUser(nextUser);
  };

  const login = async (credentials) => {
    const data = await api.login(credentials);
    applySession(data.token, data.user);
    return data.user;
  };

  const register = async (payload) => {
    const data = await api.register(payload);
    applySession(data.token, data.user);
    return data.user;
  };

  const refreshProfile = async () => {
    if (!token) return null;
    const data = await api.me();
    setUser(data.user);
    return data.user;
  };

  const logout = () => {
    applySession(null, null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: Boolean(user && token),
        login,
        register,
        refreshProfile,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
