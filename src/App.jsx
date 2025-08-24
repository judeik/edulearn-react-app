// src/App.jsx
import React, { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

// Components
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CourseCard from "@/components/CourseCard";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";
import FlashMessage from "@/components/FlashMessage";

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

  return (
    <>
      {/* Navbar */}
      <Navbar />

      {/* Flash Message */}
      {flash.message && (
        <FlashMessage
          message={flash.message}
          type={flash.type}
          onClose={handleCloseFlash}
        />
      )}

      {/* Main Content */}
      <main id="main-content" className="container">
        <Routes>
          {/* Home Page */}
          <Route
            path="/"
            element={
              <>
                <Hero
                  title="Welcome to EduLearn 🚀"
                  subtitle="Your one-stop platform for learning, courses, and community growth."
                  buttonText="Get Started"
                />

                {/* Courses Section */}
                <section className="grid grid-3">
                  <CourseCard
                    title="Interactive Courses"
                    description="Learn at your own pace with curated courses."
                  />
                  <CourseCard
                    title="Community Forums"
                    description="Engage with fellow learners and instructors."
                  />
                  <CourseCard
                    title="Track Progress"
                    description="Monitor your achievements and growth."
                  />
                </section>

                {/* Testimonials */}
                <Testimonials
                  title="What our learners say"
                  testimonials={[
                    { text: "This platform changed my life!", author: "Jane D." },
                    { text: "Highly interactive courses!", author: "John S." },
                  ]}
                />
              </>
            }
          />

          {/* Courses Page - Protected */}
          <Route
            path="/courses"
            element={
              isAuthenticated ? (
                <section className="grid grid-3">
                  <CourseCard
                    title="React Basics"
                    description="Start your journey with ReactJS."
                  />
                  <CourseCard
                    title="Advanced JavaScript"
                    description="Deep dive into modern JS."
                  />
                  <CourseCard
                    title="AI & Machine Learning"
                    description="Learn AI concepts and applications."
                  />
                </section>
              ) : (
                <Navigate to="/login" />
              )
            }
          />

          {/* Forum Page - Protected */}
          <Route
            path="/forum"
            element={
              isAuthenticated ? (
                <section className="grid grid-1">
                  <h1>💬 Forum</h1>
                  <p>Engage with other learners and share knowledge.</p>
                </section>
              ) : (
                <Navigate to="/login" />
              )
            }
          />

          {/* Login Page */}
          <Route
            path="/login"
            element={
              !isAuthenticated ? (
                <section className="grid grid-1">
                  <h1>🔐 Login</h1>
                  <p>Access your account and continue learning.</p>
                </section>
              ) : (
                <Navigate to="/" />
              )
            }
          />

          {/* Register Page */}
          <Route
            path="/register"
            element={
              !isAuthenticated ? (
                <section className="grid grid-1">
                  <h1>📝 Register</h1>
                  <p>Create an account to start your learning journey.</p>
                </section>
              ) : (
                <Navigate to="/" />
              )
            }
          />
        </Routes>
      </main>

      {/* Footer */}
      <Footer />
    </>
  );
}
