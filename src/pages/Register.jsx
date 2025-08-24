// src/pages/Register.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { useFlash } from "@/context/FlashContext";

/**
 * Register Page
 * - Allows users to create an account (dummy simulation)
 * - Shows flash messages on successful registration
 * - Redirects to login page after registration
 * - If user is already logged in, shows a notice
 */
const Register = () => {
  const { isAuthenticated } = useAuth();
  const { showFlash } = useFlash();
  const navigate = useNavigate();

  // Form state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    // Dummy registration logic (replace with real API later)
    showFlash("Account created successfully!", "success");

    // Redirect to login page after successful registration
    navigate("/login");
  };

  // If user is already logged in
  if (isAuthenticated) {
    return (
      <main className="container">
        <h1>📝 Register</h1>
        <p>You are already logged in.</p>
      </main>
    );
  }

  return (
    <main className="container">
      <h1>📝 Register</h1>

      {/* Registration Form */}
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
          placeholder="Enter a secure password"
          required
        />

        <button type="submit">Register</button>
      </form>
    </main>
  );
};

export default Register;
