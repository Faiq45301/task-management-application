import { createContext, useContext, useState, useEffect, useCallback } from "react";
import localStorageService from "../services/localStorageService";
import { AuthAPI } from "../api/auth";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorageService.getToken());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // ---- login ----
  const login = useCallback(async (email, password) => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await AuthAPI.login({ email, password });
      localStorageService.setToken(data.token);
      setToken(data.token);
      setUser(data.user);
    } catch (err) {
      setError(err.response?.data?.error || "Login failed");
    } finally {
      setLoading(false);
    }
  }, []);

  // ---- signup ----
  const signup = useCallback(async (name, email, password) => {
    setLoading(true);
    setError(null);
    try {
      await AuthAPI.signup({ name, email, password });
      await login(email, password);
    } catch (err) {
      setError(err.response?.data?.error || "Signup failed");
    } finally {
      setLoading(false);
    }
  }, [login]);

  // ---- logout ----
  const logout = useCallback(() => {
    localStorageService.clearToken();
    setUser(null);
    setToken(null);
  }, []);

  // ---- restore session on mount ----
  useEffect(() => {
    const stored = localStorageService.getToken();
    if (stored) {
      setToken(stored);
      // optionally: decode token or call backend to fetch user profile
    }
  }, []);

  return (
    <AuthContext.Provider value={{ user, token, loading, error, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
