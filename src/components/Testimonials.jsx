// src/components/Testimonials.jsx
import React from "react";

/**
 * Testimonials Component
 *
 * Props:
 * - title (string): Section heading (e.g., "What our learners say")
 * - testimonials (array of objects): Each testimonial object should have:
 *      - text (string): The testimonial content
 *      - author (string): The person giving the testimonial
 */
const Testimonials = ({ title = "Testimonials", testimonials = [] }) => {
  if (!testimonials.length) return null; // Don't render if empty

  return (
    <section className="testimonials">
      {title && <h2 className="testimonials__title">{title}</h2>}

      {testimonials.map((item, index) => (
        <div key={index} className="testimonial-item">
          {item.text && <p className="testimonial-item__text">{item.text}</p>}
          {item.author && (
            <span className="testimonial-item__author">{item.author}</span>
          )}
        </div>
      ))}
    </section>
  );
};

export default Testimonials;
