// src/pages/Courses.jsx
import React from "react";
import CourseCard from "@/components/CourseCard";

const Courses = () => {
  return (
    <main className="container">
      <h1>📚 Courses</h1>
      <p>Browse, enroll, and track your progress.</p>

      <section className="grid grid-3" aria-label="All Courses">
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
    </main>
  );
};

export default Courses;
