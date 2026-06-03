import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="home-container">
      <div className="hero-section">
        <h1>Welcome to Library Management System</h1>
        <p>Manage your library efficiently with our modern system</p>
        <div className="hero-buttons">
          <Link to="/signup" className="btn-primary">Get Started</Link>
          <Link to="/login" className="btn-secondary">Login</Link>
        </div>
      </div>
      <div className="features-section">
        <h2>Features</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">📚</div>
            <h3>Manage Books</h3>
            <p>Add, edit, and delete books easily</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔍</div>
            <h3>Search & Filter</h3>
            <p>Find books by title, author, or category</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>Dashboard</h3>
            <p>View statistics and insights</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">👤</div>
            <h3>User Profile</h3>
            <p>Manage your account settings</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;