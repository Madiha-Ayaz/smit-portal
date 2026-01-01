import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const IDCard = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  // Mock data for students
  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      const mockStudents = [
        { id: 1, name: 'John Doe', email: 'john@example.com', rollNumber: 'S001', course: 'Computer Science', phone: '123-456-7890' },
        { id: 2, name: 'Jane Smith', email: 'jane@example.com', rollNumber: 'S002', course: 'Mathematics', phone: '098-765-4321' },
        { id: 3, name: 'Mike Johnson', email: 'mike@example.com', rollNumber: 'S003', course: 'Physics', phone: '555-123-4567' },
      ];
      setStudents(mockStudents);
      setLoading(false);
    }, 1000);
  }, []);

  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.rollNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.course.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return <div className="loading">Loading students...</div>;
  }

  return (
    <div className="id-card-page">
      <div className="page-header">
        <h1>ID Cards</h1>
        <Link to="/dashboard/id-card/generate" className="btn btn-primary">
          Generate ID Card
        </Link>
      </div>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Search students..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="students-list">
        <table className="students-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Roll Number</th>
              <th>Course</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.map((student) => (
              <tr key={student.id}>
                <td>{student.id}</td>
                <td>{student.name}</td>
                <td>{student.rollNumber}</td>
                <td>{student.course}</td>
                <td>
                  <Link to={`/dashboard/id-card/${student.id}`} className="btn btn-sm btn-secondary">
                    View ID Card
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default IDCard;