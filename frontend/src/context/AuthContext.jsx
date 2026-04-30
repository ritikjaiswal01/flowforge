import { createContext, useContext, useMemo, useState } from "react";
import { api } from "../services/api";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("flowforge_user");
    return saved ? JSON.parse(saved) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem("flowforge_token"));
  const [authLoading, setAuthLoading] = useState(false);

  const persistSession = (payload) => {
    localStorage.setItem("flowforge_token", payload.token);
    localStorage.setItem("flowforge_user", JSON.stringify(payload.user));
    setToken(payload.token);
    setUser(payload.user);
  };

  const login = async (credentials) => {
    setAuthLoading(true);
    try {
      const { data } = await api.post("/auth/login", credentials);
      persistSession(data);
      return data.user;
    } finally {
      setAuthLoading(false);
    }
  };

  const sendSignupOtp = async (values) => {
    setAuthLoading(true);
    try {
      const { data } = await api.post("/auth/signup/send-otp", values);
      return data;
    } finally {
      setAuthLoading(false);
    }
  };

  const verifySignupOtp = async (values) => {
    setAuthLoading(true);
    try {
      const { data } = await api.post("/auth/signup/verify", values);
      persistSession(data);
      return data.user;
    } finally {
      setAuthLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem("flowforge_token");
    localStorage.removeItem("flowforge_user");
    setToken(null);
    setUser(null);
  };

  const value = useMemo(
    () => ({
      user,
      token,
      isAuthenticated: Boolean(token),
      authLoading,
      login,
      sendSignupOtp,
      verifySignupOtp,
      logout
    }),
    [user, token, authLoading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
