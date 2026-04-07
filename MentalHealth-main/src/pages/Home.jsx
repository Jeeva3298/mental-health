import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="home-page">
      <section className="hero-section">
        <h1>Your Mental Wellness Journey Starts Here</h1>
        <p>Access professional counseling, peer support, and self-help resources tailored for students.</p>
        <Link to="/register" className="btn-primary">
          Get Started
        </Link>
      </section>
      
      {/* You can add more sections here later */}
    </div>
  );
};

export default Home;