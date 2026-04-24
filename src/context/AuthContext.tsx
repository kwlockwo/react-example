import { createContext, useContext, useState, useCallback, ReactNode } from "react";

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: "admin" | "user";
}

interface AuthContextValue {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const MOCK_USERS: Record<string, User & { password: string }> = {
  "admin@example.com": {
    id: "1",
    name: "Alex Johnson",
    email: "admin@example.com",
    avatar: "AJ",
    role: "admin",
    password: "password",
  },
  "user@example.com": {
    id: "2",
    name: "Sam Rivera",
    email: "user@example.com",
    avatar: "SR",
    role: "user",
    password: "password",
  },
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const stored = localStorage.getItem("auth_user");
    return stored ? JSON.parse(stored) : null;
  });

  const login = useCallback(async (email: string, password: string) => {
    await new Promise((r) => setTimeout(r, 600));
    const match = MOCK_USERS[email];
    if (!match || match.password !== password) {
      throw new Error("Invalid email or password");
    }
    const { password: _pw, ...userData } = match;
    setUser(userData);
    localStorage.setItem("auth_user", JSON.stringify(userData));
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem("auth_user");
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
