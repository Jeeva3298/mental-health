import React from 'react';

const AdminDashboard = () => {
  return (
    <div className="admin-dashboard">
      <h1>Admin Dashboard</h1>
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Users</h3>
          <p>156</p>
        </div>
        <div className="stat-card">
          <h3>Active Sessions</h3>
          <p>8</p>
        </div>
        <div className="stat-card">
          <h3>Resources</h3>
          <p>45</p>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;