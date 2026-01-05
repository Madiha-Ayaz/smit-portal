import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import '../styles/HomePage.css';

const HomePage = () => {
  const { currentUser, logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
      window.location.href = '/login';
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <div className="homepage-container">
      <header className="homepage-header">
        <div className="header-content">
          <h1 className="welcome-title">Welcome to Student Portal</h1>
          {currentUser && (
            <div className="user-info">
              <span className="user-email">Hello, {currentUser.email}</span>
              <button onClick={handleLogout} className="logout-btn">Logout</button>
            </div>
          )}
        </div>
      </header>

      <main className="homepage-main">
        <section className="hero-section">
          <div className="hero-content">
            <h2 className="hero-title">Start Your Learning Journey</h2>
            <p className="hero-description">
              Join our comprehensive web development course and transform your career with hands-on learning and expert guidance.
            </p>
            <div className="hero-buttons">
              <Link to="/course-details" className="cta-button primary">
                View Course Details
              </Link>
              <Link to="/register" className="cta-button secondary">
                Register Now
              </Link>
            </div>
          </div>
        </section>

        <section className="features-section">
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">📚</div>
              <h3>Expert-Led Courses</h3>
              <p>Learn from industry professionals with years of experience</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💻</div>
              <h3>Hands-On Projects</h3>
              <p>Build real-world projects to enhance your portfolio</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🎓</div>
              <h3>Certification</h3>
              <p>Receive industry-recognized certificates upon completion</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💼</div>
              <h3>Career Support</h3>
              <p>Get job placement assistance and career guidance</p>
            </div>
          </div>
        </section>

        <section className="testimonials-section">
          <h2 className="section-title">What Our Students Say</h2>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <p className="testimonial-text">
                "This course completely transformed my career. The hands-on approach and expert instructors made all the difference."
              </p>
              <div className="testimonial-author">- Sarah Johnson</div>
            </div>
            <div className="testimonial-card">
              <p className="testimonial-text">
                "I went from zero to a full-time developer in just 3 months. Highly recommend this program!"
              </p>
              <div className="testimonial-author">- Mike Chen</div>
            </div>
          </div>
        </section>
      </main>

      <footer className="homepage-footer">
        <p>&copy; 2026 Student Portal. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default HomePage;