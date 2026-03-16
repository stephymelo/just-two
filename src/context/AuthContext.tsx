import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import type { UserId } from "../types";

interface AuthContextType {
  currentUserId: UserId | null;
  login: (userId: UserId) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType>({
  currentUserId: null,
  login: () => {},
  logout: () => {},
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [currentUserId, setCurrentUserId] = useState<UserId | null>(() => {
    const stored = localStorage.getItem("just-two-user");
    if (stored === "steph" || stored === "max") return stored;
    return null;
  });

  useEffect(() => {
    if (currentUserId) {
      localStorage.setItem("just-two-user", currentUserId);
    } else {
      localStorage.removeItem("just-two-user");
    }
  }, [currentUserId]);

  const login = (userId: UserId) => setCurrentUserId(userId);
  const logout = () => setCurrentUserId(null);

  return (
    <AuthContext.Provider value={{ currentUserId, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
