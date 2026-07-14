import { createContext, useContext, useEffect, useState } from "react";

interface AuthUser {
  token: string;
  name: string;
  email: string;
  role: string;
}

interface AuthContextType {
  user: AuthUser | null;
  isAdmin: boolean;
  loginUser: (userData: AuthUser) => void;
  logoutUser: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

function isTokenExpired(token: string) {
  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    const expiryTime = payload.exp * 1000;

    return Date.now() > expiryTime;
  } catch {
    return true;
  }
}

export function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [user, setUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");

    if (savedUser) {
      const parsedUser = JSON.parse(savedUser);

      if (isTokenExpired(parsedUser.token)) {
        localStorage.removeItem("user");
        setUser(null);
      } else {
        setUser(parsedUser);
      }
    }
  }, []);

  function loginUser(userData: AuthUser) {
    localStorage.setItem("user", JSON.stringify(userData));
    setUser(userData);
  }

  function logoutUser() {
    localStorage.removeItem("user");
    setUser(null);
  }

  const isAdmin = user?.role?.toLowerCase() === "admin";

  return (
    <AuthContext.Provider
      value={{
        user,
        isAdmin,
        loginUser,
        logoutUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}