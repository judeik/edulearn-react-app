// src/components/Footer.jsx
import React from "react";
import PropTypes from "prop-types";

/**
 * Footer Component
 *
 * Props:
 * - links: Array of objects { label: string, href: string }
 * - socialIcons: Array of objects { icon: JSX.Element | string, href: string }
 * - companyName: string
 */
const Footer = ({
  links = [
    { label: "Home", href: "/" },
    { label: "Courses", href: "/courses" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  socialIcons = [
    { icon: "🌐", href: "#" },
    { icon: "🐦", href: "#" },
    { icon: "📘", href: "#" },
  ],
  companyName = "EduLearn",
}) => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Navigation Links */}
        <nav className="footer-nav">
          {links.map((link, index) => (
            <a key={index} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        {/* Social Icons */}
        <div className="social-icons">
          {socialIcons.map((item, index) => (
            <a key={index} href={item.href}>
              {item.icon}
            </a>
          ))}
        </div>

        {/* Copyright */}
        <p className="footer__text">
          © {new Date().getFullYear()} {companyName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

Footer.propTypes = {
  links: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      href: PropTypes.string.isRequired,
    })
  ),
  socialIcons: PropTypes.arrayOf(
    PropTypes.shape({
      icon: PropTypes.oneOfType([PropTypes.element, PropTypes.string]).isRequired,
      href: PropTypes.string.isRequired,
    })
  ),
  companyName: PropTypes.string,
};

export default Footer;
