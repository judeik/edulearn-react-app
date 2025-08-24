// src/App.jsx
import React, { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

// Components
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FlashMessage from "@/components/FlashMessage";

// Pages
import Home from "@/pages/Home";
import Courses from "@/pages/Courses";
import Forum from "@/pages/Forum";
import Login from "@/pages/Login";
import Register from "@/pages/Register";

// Dashboards
import AdminDashboard from "@/pages/Dashboard/AdminDashboard";
import InstructorDashboard from "@/pages/Dashboard/InstructorDashboard";
import StudentDashboard from "@/pages/Dashboard/StudentDashboard";

// Hooks
import { useAuth } from "@/hooks/useAuth";

// Styles
import "@/styles/index.css";
import "@/styles/components.css";

export default function App() {
  const { isAuthenticated } = useAuth(); // Auth state
  const [flash, setFlash] = useState({
    message: "Welcome to EduLearn!",
    type: "success",
  });

  // Close flash message
  const handleCloseFlash = () => setFlash({ ...flash, message: "" });

  /**
   * ProtectedRoute component
   * Wraps children components that require authentication
   */
  const ProtectedRoute = ({ children }) =>
    isAuthenticated ? children : <Navigate to="/login" />;

  /**
   * RoleProtectedRoute
   * Wraps routes that require a specific role
   */
  const RoleProtectedRoute = ({ children, allowedRoles }) => {
    if (!isAuthenticated) return <Navigate to="/login" />;
    if (!allowedRoles.includes(user?.role)) return <Navigate to="/" />;
    return children;
  };

  return (
    <>
      {/* Navbar */}
      <Navbar />

      {/* Global Flash Message */}
      {flash.message && (
        <FlashMessage
          message={flash.message}
          type={flash.type}
          onClose={handleCloseFlash}
        />
      )}

      {/* Main content Routes */}
      <main id="main-content" className="container">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route
            path="/login"
            element={!isAuthenticated ? <Login /> : <Navigate to="/" />}
          />
          <Route
            path="/register"
            element={!isAuthenticated ? <Register /> : <Navigate to="/" />}
          />

          {/* Protected Routes */}
          <Route
            path="/courses"
            element={
              <ProtectedRoute>
                <Courses />
              </ProtectedRoute>
            }
          />
          <Route
            path="/forum"
            element={
              <ProtectedRoute>
                <Forum />
              </ProtectedRoute>
            }
          />

         {/* Role-Based Dashboards */}
          <Route
            path="/dashboard/admin"
            element={
              <RoleProtectedRoute allowedRoles={["admin"]}>
                <AdminDashboard />
              </RoleProtectedRoute>
            }
          />
          <Route
            path="/dashboard/instructor"
            element={
              <RoleProtectedRoute allowedRoles={["instructor"]}>
                <InstructorDashboard />
              </RoleProtectedRoute>
            }
          />
          <Route
            path="/dashboard/student"
            element={
              <RoleProtectedRoute allowedRoles={["student"]}>
                <StudentDashboard />
              </RoleProtectedRoute>
            }
          />

          {/* Fallback for unknown routes */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>

      {/* Footer */}
      <Footer />
    </>
  );
}
