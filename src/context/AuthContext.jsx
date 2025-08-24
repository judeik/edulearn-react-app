// src/context/AuthContext.jsx
import React, { createContext, useState, useEffect, useContext } from "react";

// ===========================
// AuthContext
// ===========================
export const AuthContext = createContext();

/**
 * AuthProvider
 * Provides authentication state and actions to the app.
 *
 * Wrap your application with this provider in index.jsx:
 * <AuthProvider>
 *    <App />
 * </AuthProvider>
 */
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // User info
  const [isAuthenticated, setIsAuthenticated] = useState(false); // Auth status

  // Load user data from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
      setIsAuthenticated(true);
    }
  }, []);

  /**
   * login
   * @param {Object} userData - information about the user
   */
  const login = (userData) => {
    setUser(userData);
    setIsAuthenticated(true);
    localStorage.setItem("user", JSON.stringify(userData));
  };

  /**
   * logout
   * Clears user info and localStorage
   */
  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// ===========================
// Custom hook for easy usage
// ===========================
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
