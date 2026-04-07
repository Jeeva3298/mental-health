import React from 'react';

const Dashboard = ({ user }) => {
  return (
    <div className="dashboard">
      <h1>Welcome, {user?.name}!</h1>
      <div className="dashboard-grid">
        <div className="dashboard-card">
          <h3>Your Progress</h3>
          <p>Start your wellness journey today</p>
        </div>
        <div className="dashboard-card">
          <h3>Upcoming Sessions</h3>
          <p>No sessions scheduled</p>
        </div>
        <div className="dashboard-card">
          <h3>Resources</h3>
          <p>Explore self-help materials</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;