import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const GenerateIDCard = () => {
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Mock data for students
  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      const mockStudents = [
        { id: 1, name: 'John Doe', email: 'john@example.com', rollNumber: 'S001', course: 'Computer Science', phone: '123-456-7890', address: '123 Main St' },
        { id: 2, name: 'Jane Smith', email: 'jane@example.com', rollNumber: 'S002', course: 'Mathematics', phone: '098-765-4321', address: '456 Oak Ave' },
        { id: 3, name: 'Mike Johnson', email: 'mike@example.com', rollNumber: 'S003', course: 'Physics', phone: '555-123-4567', address: '789 Pine Rd' },
      ];
      setStudents(mockStudents);
      setLoading(false);
    }, 1000);
  }, []);

  const handleGenerate = () => {
    if (!selectedStudent) {
      alert('Please select a student');
      return;
    }

    // Navigate to the ID card preview page
    const student = students.find(s => s.id === parseInt(selectedStudent));
    if (student) {
      navigate(`/dashboard/id-card/${student.id}`);
    }
  };

  if (loading) {
    return <div className="loading">Loading students...</div>;
  }

  return (
    <div className="generate-id-card-page">
      <div className="page-header">
        <h1>Generate ID Card</h1>
      </div>

      <div className="generate-form">
        <div className="form-group">
          <label htmlFor="studentSelect">Select Student:</label>
          <select
            id="studentSelect"
            value={selectedStudent}
            onChange={(e) => setSelectedStudent(e.target.value)}
            className="responsive-select"
          >
            <option value="">Select a student</option>
            {students.map(student => (
              <option key={student.id} value={student.id}>
                {student.name} ({student.rollNumber})
              </option>
            ))}
          </select>
        </div>

        <div className="form-actions">
          <button type="button" onClick={() => navigate('/dashboard/id-card')} className="btn btn-secondary">
            Cancel
          </button>
          <button onClick={handleGenerate} className="btn btn-primary">
            Generate ID Card
          </button>
        </div>
      </div>

      <div className="id-card-preview">
        <h3>ID Card Preview</h3>
        <div className="id-card-template">
          <div className="id-card-header">
            <h2>Student ID Card</h2>
            <p>ABC University</p>
          </div>
          <div className="id-card-body">
            <div className="id-card-photo">
              <div className="photo-placeholder">Photo</div>
            </div>
            <div className="id-card-info">
              <div className="info-row">
                <span className="label">Name:</span>
                <span className="value">{selectedStudent ? students.find(s => s.id === parseInt(selectedStudent))?.name : 'Student Name'}</span>
              </div>
              <div className="info-row">
                <span className="label">Roll No:</span>
                <span className="value">{selectedStudent ? students.find(s => s.id === parseInt(selectedStudent))?.rollNumber : 'S000'}</span>
              </div>
              <div className="info-row">
                <span className="label">Course:</span>
                <span className="value">{selectedStudent ? students.find(s => s.id === parseInt(selectedStudent))?.course : 'Course Name'}</span>
              </div>
              <div className="info-row">
                <span className="label">Phone:</span>
                <span className="value">{selectedStudent ? students.find(s => s.id === parseInt(selectedStudent))?.phone : 'Phone Number'}</span>
              </div>
            </div>
          </div>
          <div className="id-card-footer">
            <p>Valid Till: Dec 2025</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GenerateIDCard;