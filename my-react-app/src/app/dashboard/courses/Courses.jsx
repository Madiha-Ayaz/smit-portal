import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Courses = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  // Mock data for courses
  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      const mockCourses = [
        { id: 1, name: 'Computer Science', code: 'CS101', instructor: 'Dr. Smith', credits: 3 },
        { id: 2, name: 'Mathematics', code: 'MATH201', instructor: 'Prof. Johnson', credits: 4 },
        { id: 3, name: 'Physics', code: 'PHYS101', instructor: 'Dr. Williams', credits: 3 },
        { id: 4, name: 'Chemistry', code: 'CHEM101', instructor: 'Prof. Brown', credits: 4 },
        { id: 5, name: 'Biology', code: 'BIO101', instructor: 'Dr. Davis', credits: 3 },
      ];
      setCourses(mockCourses);
      setLoading(false);
    }, 1000);
  }, []);

  const filteredCourses = courses.filter(course =>
    course.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    course.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
    course.instructor.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return <div className="loading">Loading courses...</div>;
  }

  return (
    <div className="courses-page">
      <div className="page-header">
        <h1>Courses</h1>
        <Link to="/dashboard/courses/add" className="btn btn-primary">
          Add Course
        </Link>
      </div>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Search courses..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="courses-list">
        <table className="courses-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Course Name</th>
              <th>Code</th>
              <th>Instructor</th>
              <th>Credits</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredCourses.map((course) => (
              <tr key={course.id}>
                <td>{course.id}</td>
                <td>{course.name}</td>
                <td>{course.code}</td>
                <td>{course.instructor}</td>
                <td>{course.credits}</td>
                <td>
                  <button className="btn btn-sm btn-secondary">
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Courses;
