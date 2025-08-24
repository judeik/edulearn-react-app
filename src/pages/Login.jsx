// src/pages/Login.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { useFlash } from "@/context/FlashContext";

/**
 * Login Page
 * - Allows users to log in using email and password (dummy simulation)
 * - Shows flash messages on successful login
 * - Redirects to landing page or home
 * - If user is already logged in, shows a notice
 */
const Login = () => {
  const { login, isAuthenticated } = useAuth();
  const { showFlash } = useFlash();
  const navigate = useNavigate();

  // Form state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Handle login form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    // Dummy login simulation
    login({ email, role: "student" }); // you can adjust role as needed
    showFlash("Logged in successfully!", "success");
    navigate("/"); // Redirect after login
  };

  // If user is already logged in
  if (isAuthenticated) {
    return (
      <main className="container">
        <h1>🔐 Login</h1>
        <p>You are already logged in.</p>
      </main>
    );
  }

  return (
    <main className="container">
      <h1>🔐 Login</h1>
      <form onSubmit={handleSubmit} className="grid grid-1">
        <label htmlFor="email">Email:</label>
        <input
          type="email"
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          required
        />

        <label htmlFor="password">Password:</label>
        <input
          type="password"
          id="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter your password"
          required
        />

        <button type="submit">Login</button>
      </form>
    </main>
  );
};

export default Login;
