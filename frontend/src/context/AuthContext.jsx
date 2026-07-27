import React, { createContext, useContext, useState } from "react";
const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);
const readSavedUser = () => {
  try {
    return JSON.parse(localStorage.getItem("user") || "null");
  } catch {
    localStorage.removeItem("user");
    return null;
  }
};
export function AuthProvider({ children }) {
  const [user, setUser] = useState(readSavedUser);
  const login = (email, password) => {
    const u = {
      name: email.includes("admin") ? "Admin" : "Book Lover",
      email,
      role: email.includes("admin") ? "admin" : "user",
    };
    localStorage.setItem("user", JSON.stringify(u));
    setUser(u);
    return true;
  };
  const register = (name, email) => {
    const u = {
      name: name || (email.includes("admin") ? "Admin" : "Book Lover"),
      email,
      role: email.includes("admin") ? "admin" : "user",
    };
    localStorage.setItem("user", JSON.stringify(u));
    setUser(u);
    return true;
  };
  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };
  return (
    <AuthContext.Provider value={{ user, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
}
