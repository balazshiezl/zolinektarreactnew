import { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const adminFlag = localStorage.getItem("isAdmin");
    setIsLoggedIn(!!token);
    setIsAdmin(adminFlag === "true");
  }, []);

  const login = (token, adminFlag) => {
    localStorage.setItem("token", token);
    localStorage.setItem("isAdmin", adminFlag);
    setIsLoggedIn(true);
    setIsAdmin(adminFlag === true || adminFlag === "true");
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("isAdmin");
    localStorage.removeItem("cart");
    setIsLoggedIn(false);
    setIsAdmin(false);
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn, isAdmin, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
