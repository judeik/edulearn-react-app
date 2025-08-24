import React from "react";

/**
 * AdminDashboard Component
 * 
 * This is the main admin dashboard page where admins can
 * manage users, courses, and site settings.
 */
const AdminDashboard = () => {
  return (
    <section className="dashboard container">
      <h1>🛠 Admin Dashboard</h1>
      <p>Welcome, Admin! Here you can manage users, courses, and platform settings.</p>

      {/* Example: Quick Stats */}
      <div className="dashboard-cards grid grid-3">
        <div className="dashboard-card">Users: 120</div>
        <div className="dashboard-card">Courses: 25</div>
        <div className="dashboard-card">Active Sessions: 15</div>
      </div>

      {/* Placeholder for other admin components */}
      <div className="dashboard-content">
        <p>Manage content, view reports, and configure settings here.</p>
      </div>
    </section>
  );
};

export default AdminDashboard;
