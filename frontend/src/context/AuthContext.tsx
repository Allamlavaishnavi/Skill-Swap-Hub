import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import { api } from "@/services/api";

export interface User {
  _id: string;
  name: string;
  email: string;
  role: string;
}

// ✅ Match backend EXACTLY
interface AuthResponse {
  user: {
    _id: string;
    name: string;
    email: string;
    role: string;
  };
  token: string;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (
    name: string,
    email: string,
    password: string
  ) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);

  // ✅ Load session on refresh
  useEffect(() => {
    const savedToken = localStorage.getItem("skillswap_token");
    const savedUser = localStorage.getItem("skillswap_user");

    if (savedToken && savedUser) {
      try {
        setToken(savedToken);
        setUser(JSON.parse(savedUser));
      } catch {
        localStorage.removeItem("skillswap_token");
        localStorage.removeItem("skillswap_user");
      }
    }
  }, []);

  // ✅ LOGIN (FIXED)
  const login = async (email: string, password: string) => {
  const result = await api.login(email, password);

  const userData: User = {
    _id: result.user._id,
    name: result.user.name,
    email: result.user.email,
    role: result.user.role,
  };

  setUser(userData);
  setToken(result.token);

  localStorage.setItem("skillswap_token", result.token);
  localStorage.setItem("skillswap_user", JSON.stringify(userData));

  return result;
};

  // ✅ REGISTER (FIXED)
  const register = async (name: string, email: string, password: string) => {
  const result = await api.register(name, email, password);

  const userData: User = {
    _id: result.user._id,
    name: result.user.name,
    email: result.user.email,
    role: result.user.role,
  };

  setUser(userData);
  setToken(result.token);

  localStorage.setItem("skillswap_token", result.token);
  localStorage.setItem("skillswap_user", JSON.stringify(userData));

  return result;
};
  // ✅ LOGOUT
  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("skillswap_token");
    localStorage.removeItem("skillswap_user");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        login,
        register,
        logout,
        isAuthenticated: !!token,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return ctx;
};