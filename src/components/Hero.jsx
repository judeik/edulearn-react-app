// src/components/Hero.jsx
import React from "react";

/**
 * Hero Component
 * 
 * Props:
 * - title (string): Main headline
 * - subtitle (string): Secondary text
 * - buttonText (string): Text for the call-to-action button
 * - onButtonClick (function, optional): Callback when button is clicked
 */
const Hero = ({ title, subtitle, buttonText, onButtonClick }) => {
  return (
    <section className="hero">
      {title && <h1 className="hero__title">{title}</h1>}
      {subtitle && <p className="hero__subtitle">{subtitle}</p>}
      {buttonText && (
        <button
          className="hero__button"
          onClick={onButtonClick ? onButtonClick : () => {}}
        >
          {buttonText}
        </button>
      )}
    </section>
  );
};

export default Hero;
