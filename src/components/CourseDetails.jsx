import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Link } from 'react-router-dom';
import '../styles/CourseDetails.css';

const CourseDetails = () => {
  const { currentUser } = useAuth();

  // Course data for Web Development
  const webDevelopmentCourse = {
    title: "Web Development Bootcamp",
    description: "Master modern web development with HTML, CSS, JavaScript, React, Node.js and more.",
    duration: "12 weeks",
    schedule: "Morning (9:00 AM - 12:00 PM) | Evening (5:00 PM - 8:00 PM)",
    prerequisites: ["Basic computer knowledge", "Interest in coding"],
    topics: [
      "HTML5 & CSS3",
      "JavaScript ES6+",
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Git & GitHub",
      "Responsive Design",
      "API Development"
    ],
    benefits: [
      "Hands-on projects",
      "Real-world applications",
      "Portfolio development",
      "Job placement assistance",
      "Lifetime access to course materials"
    ],
    fee: "₹25,000",
    instructor: "John Doe",
    rating: 4.8
  };

  return (
    <div className="course-details-container">
      <div className="course-header">
        <h1 className="course-title">{webDevelopmentCourse.title}</h1>
        <div className="course-rating">
          <span className="rating-value">★ {webDevelopmentCourse.rating}</span>
          <span className="instructor">Instructor: {webDevelopmentCourse.instructor}</span>
        </div>
      </div>

      <div className="course-content">
        <div className="course-info">
          <div className="course-description">
            <h2>Course Description</h2>
            <p>{webDevelopmentCourse.description}</p>
          </div>

          <div className="course-specs">
            <div className="spec-item">
              <strong>Duration:</strong> {webDevelopmentCourse.duration}
            </div>
            <div className="spec-item">
              <strong>Schedule:</strong> {webDevelopmentCourse.schedule}
            </div>
            <div className="spec-item">
              <strong>Fee:</strong> {webDevelopmentCourse.fee}
            </div>
          </div>

          <div className="course-prerequisites">
            <h3>Prerequisites</h3>
            <ul>
              {webDevelopmentCourse.prerequisites.map((prereq, index) => (
                <li key={index}>{prereq}</li>
              ))}
            </ul>
          </div>

          <div className="course-topics">
            <h3>What You'll Learn</h3>
            <ul>
              {webDevelopmentCourse.topics.map((topic, index) => (
                <li key={index} className="topic-item">
                  <span className="topic-bullet">•</span>
                  {topic}
                </li>
              ))}
            </ul>
          </div>

          <div className="course-benefits">
            <h3>Course Benefits</h3>
            <ul>
              {webDevelopmentCourse.benefits.map((benefit, index) => (
                <li key={index} className="benefit-item">
                  <span className="benefit-icon">✓</span>
                  {benefit}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="course-enrollment">
          <div className="enrollment-card">
            <h3>Enroll Now</h3>
            <p className="course-fee">Fee: <strong>{webDevelopmentCourse.fee}</strong></p>

            {currentUser ? (
              <Link to="/dashboard" className="enroll-button">
                Enroll in Course
              </Link>
            ) : (
              <Link to="/login" className="enroll-button login-required">
                Login to Enroll
              </Link>
            )}

            <p className="enrollment-note">
              Limited seats available! Enroll now to secure your spot.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetails;