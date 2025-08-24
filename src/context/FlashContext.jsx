// src/context/FlashContext.jsx
import { createContext, useContext, useState, useCallback } from "react";
import FlashMessage from "@components/FlashMessage";

// 1. Create context
const FlashContext = createContext();

// 2. Hook for using flash in components
export const useFlash = () => useContext(FlashContext);

// 3. Provider to wrap app
export function FlashProvider({ children }) {
  const [flash, setFlash] = useState({ message: "", type: "" });

  // Show flash with message + type
  const showFlash = useCallback((message, type = "info") => {
    setFlash({ message, type });
  }, []);

  // Hide flash
  const hideFlash = useCallback(() => {
    setFlash({ message: "", type: "" });
  }, []);

  return (
    <FlashContext.Provider value={{ showFlash, hideFlash }}>
      {/* Render children (the app itself) */}
      {children}

      {/* Global FlashMessage (always present) */}
      <FlashMessage
        message={flash.message}
        type={flash.type}
        onClose={hideFlash}
      />
    </FlashContext.Provider>
  );
}
