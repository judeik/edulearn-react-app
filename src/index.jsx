// src/index.jsx
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App";
import { AuthProvider } from "./context/AuthContext";
import { FlashProvider } from "./context/FlashContext"; // import provider

// Global styles (apply to everything)
import "./styles/index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
    <AuthProvider>
      <FlashProvider>
        <App />
      </FlashProvider>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);
