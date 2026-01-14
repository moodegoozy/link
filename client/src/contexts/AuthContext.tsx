import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { auth, setSessionId, getSessionId } from "../lib/api";

interface User {
  id: string;
  name: string;
  phone: string;
  role: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (phone: string, password: string) => Promise<void>;
  register: (phone: string, password: string, name: string, role: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initAuth = async () => {
      if (getSessionId()) {
        try {
          const userData = await auth.me();
          setUser(userData);
        } catch (error) {
          setSessionId(null);
        }
      }
      setLoading(false);
    };

    initAuth();
  }, []);

  const login = async (phone: string, password: string) => {
    const response = await auth.login({ phone, password });
    setSessionId(response.sessionId);
    setUser(response.user);
  };

  const register = async (phone: string, password: string, name: string, role: string) => {
    const response = await auth.register({ phone, password, name, role });
    setSessionId(response.sessionId);
    setUser(response.user);
  };

  const logout = async () => {
    try {
      await auth.logout();
    } catch (error) {
      // Ignore errors
    }
    setSessionId(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
