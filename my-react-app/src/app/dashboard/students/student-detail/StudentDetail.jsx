import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

const StudentDetail = () => {
  const { studentId } = useParams();
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);

  // Mock data for students
  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      const mockStudents = [
        { id: 1, name: 'John Doe', email: 'john@example.com', rollNumber: 'S001', course: 'Computer Science', phone: '123-456-7890', address: '123 Main St' },
        { id: 2, name: 'Jane Smith', email: 'jane@example.com', rollNumber: 'S002', course: 'Mathematics', phone: '098-765-4321', address: '456 Oak Ave' },
        { id: 3, name: 'Mike Johnson', email: 'mike@example.com', rollNumber: 'S003', course: 'Physics', phone: '555-123-4567', address: '789 Pine Rd' },
      ];

      const foundStudent = mockStudents.find(s => s.id === parseInt(studentId));
      setStudent(foundStudent || mockStudents[0]); // Default to first student if not found
      setLoading(false);
    }, 1000);
  }, [studentId]);

  if (loading) {
    return <div className="loading">Loading student details...</div>;
  }

  if (!student) {
    return <div className="error">Student not found</div>;
  }

  return (
    <div className="student-detail-page">
      <div className="page-header">
        <h1>Student Details</h1>
        <Link to="/dashboard/students" className="btn btn-secondary">
          Back to Students
        </Link>
      </div>

      <div className="student-info">
        <div className="info-card">
          <h2>{student.name}</h2>
          <div className="info-grid">
            <div className="info-item">
              <label>ID:</label>
              <span>{student.id}</span>
            </div>
            <div className="info-item">
              <label>Roll Number:</label>
              <span>{student.rollNumber}</span>
            </div>
            <div className="info-item">
              <label>Email:</label>
              <span>{student.email}</span>
            </div>
            <div className="info-item">
              <label>Course:</label>
              <span>{student.course}</span>
            </div>
            <div className="info-item">
              <label>Phone:</label>
              <span>{student.phone}</span>
            </div>
            <div className="info-item">
              <label>Address:</label>
              <span>{student.address}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="student-actions">
        <Link to={`/dashboard/id-card/generate?studentId=${student.id}`} className="btn btn-primary">
          Generate ID Card
        </Link>
        <Link to={`/dashboard/attendance?studentId=${student.id}`} className="btn btn-secondary">
          View Attendance
        </Link>
      </div>
    </div>
  );
};

export default StudentDetail;