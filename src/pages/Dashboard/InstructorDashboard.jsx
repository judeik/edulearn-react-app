import React from "react";

/**
 * InstructorDashboard Component
 * 
 * This is the instructor dashboard page where instructors
 * can manage their courses, view students, and track progress.
 */
const InstructorDashboard = () => {
  return (
    <section className="dashboard container">
      <h1>📚 Instructor Dashboard</h1>
      <p>Welcome, Instructor! Manage your courses and track student progress.</p>

      {/* Example: Course Overview */}
      <div className="dashboard-cards grid grid-3">
        <div className="dashboard-card">Courses: 5</div>
        <div className="dashboard-card">Enrolled Students: 150</div>
        <div className="dashboard-card">Pending Assignments: 12</div>
      </div>

      {/* Placeholder for course management */}
      <div className="dashboard-content">
        <p>Edit courses, upload content, and view student analytics here.</p>
      </div>
    </section>
  );
};

export default InstructorDashboard;
