import { createContext, useContext, useState } from "react";
import { User } from "../types";

interface AuthCtx {
  user: User | null;
  login: (email: string, password: string) => boolean;
  register: (name: string, email: string, password: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthCtx>({ user: null, login: () => false, register: () => false, logout: () => {} });

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    try { return JSON.parse(localStorage.getItem("shopx_user") || "null"); } catch { return null; }
  });

  const login = (email: string, password: string): boolean => {
    // Admin account
    if (email === "admin@shopx.com" && password === "admin123") {
      const adminUser: User = { name: "Admin", email, role: "admin" };
      setUser(adminUser);
      localStorage.setItem("shopx_user", JSON.stringify(adminUser));
      return true;
    }
    // Regular users
    const users: User[] = JSON.parse(localStorage.getItem("shopx_users") || "[]");
    const found = users.find(u => u.email === email && u.password === password);
    if (found) {
      setUser(found);
      localStorage.setItem("shopx_user", JSON.stringify(found));
      return true;
    }
    return false;
  };

  const register = (name: string, email: string, password: string): boolean => {
    const users: User[] = JSON.parse(localStorage.getItem("shopx_users") || "[]");
    if (users.find(u => u.email === email)) return false;
    const newUser: User = { name, email, password, role: "user" };
    users.push(newUser);
    localStorage.setItem("shopx_users", JSON.stringify(users));
    setUser(newUser);
    localStorage.setItem("shopx_user", JSON.stringify(newUser));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("shopx_user");
  };

  return <AuthContext.Provider value={{ user, login, register, logout }}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
