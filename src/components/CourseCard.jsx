// src/components/CourseCard.jsx
import React from "react";

/**
 * CourseCard Component
 * 
 * Props:
 * - title (string): Course title
 * - description (string): Short description of the course
 * - image (string, optional): URL of course image
 */
const CourseCard = ({ title, description, image }) => {
  return (
    <div className="course-card">
      {image && <img src={image} alt={title} className="course-card__image" />}
      {title && <h3 className="course-card__title">{title}</h3>}
      {description && (
        <p className="course-card__description">{description}</p>
      )}
    </div>
  );
};

export default CourseCard;
