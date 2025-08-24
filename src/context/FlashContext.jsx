// src/context/FlashContext.jsx
import React, { createContext, useContext, useState, useCallback } from "react";
import FlashMessage from "@/components/FlashMessage"; // Ensure alias or relative path

// ===========================
// Flash Context
// ===========================
const FlashContext = createContext();

/**
 * useFlash
 * Custom hook to consume FlashContext easily in any component.
 * Throws an error if used outside FlashProvider.
 */
export const useFlash = () => {
  const context = useContext(FlashContext);
  if (!context) {
    throw new Error("useFlash must be used within a FlashProvider");
  }
  return context;
};

// ===========================
// FlashProvider
// Wrap your App with this to provide flash message functionality globally
// ===========================
export const FlashProvider = ({ children }) => {
  const [flash, setFlash] = useState({ message: "", type: "info" });

  /**
   * showFlash
   * Sets a new flash message
   * @param {string} message - Message text
   * @param {string} type - "info" | "success" | "error" | "warning"
   */
  const showFlash = useCallback((message, type = "info") => {
    setFlash({ message, type });
  }, []);

  /**
   * hideFlash
   * Clears current flash message
   */
  const hideFlash = useCallback(() => {
    setFlash({ message: "", type: "info" });
  }, []);

  return (
    <FlashContext.Provider value={{ showFlash, hideFlash }}>
      {children}

      {/* Global flash message component always rendered */}
      <FlashMessage
        message={flash.message}
        type={flash.type}
        onClose={hideFlash}
      />
    </FlashContext.Provider>
  );
};
