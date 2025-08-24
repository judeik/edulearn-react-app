import React from "react";

/**
 * StudentDashboard Component
 * 
 * This is the student dashboard page where learners
 * can view enrolled courses, progress, and upcoming assignments.
 */
const StudentDashboard = () => {
  return (
    <section className="dashboard container">
      <h1>🎓 Student Dashboard</h1>
      <p>Welcome, Student! Track your courses and monitor your progress.</p>

      {/* Example: Progress Overview */}
      <div className="dashboard-cards grid grid-3">
        <div className="dashboard-card">Courses Enrolled: 4</div>
        <div className="dashboard-card">Completed: 2</div>
        <div className="dashboard-card">Pending Assignments: 3</div>
      </div>

      {/* Placeholder for course list */}
      <div className="dashboard-content">
        <p>Access course materials, submit assignments, and track your progress here.</p>
      </div>
    </section>
  );
};

export default StudentDashboard;
