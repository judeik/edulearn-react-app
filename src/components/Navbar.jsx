// src/components/Navbar.jsx
import { useState } from "react";
import { Link } from "react-router-dom";
import "@/styles/Navbar.css"; // alias-based import

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);

  return (
    <header className="navbar-header">
      {/* Skip link for accessibility */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <nav className="navbar" aria-label="Main navigation">
        {/* Logo */}
        <Link to="/" className="navbar-logo">
          <span className="sr-only">Go to homepage</span>
          EduLearn
        </Link>

        {/* Hamburger Button */}
        <button
          aria-controls="primary-menu"
          aria-expanded={isMenuOpen}
          onClick={toggleMenu}
          className="navbar-toggle"
        >
          <span className="sr-only">Toggle navigation</span>
          ☰
        </button>

        {/* Menu */}
        <ul
          id="primary-menu"
          className={`navbar-menu ${isMenuOpen ? "open" : ""}`}
        >
          <li><Link to="/courses" onClick={() => setIsMenuOpen(false)}>Courses</Link></li>
          <li><Link to="/forum" onClick={() => setIsMenuOpen(false)}>Forum</Link></li>
          <li><Link to="/login" onClick={() => setIsMenuOpen(false)}>Login</Link></li>
          <li><Link to="/register" onClick={() => setIsMenuOpen(false)}>Register</Link></li>
        </ul>
      </nav>
    </header>
  );
}
