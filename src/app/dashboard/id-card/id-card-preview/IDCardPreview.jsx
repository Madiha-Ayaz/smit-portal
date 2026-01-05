import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

const IDCardPreview = () => {
  const { studentId } = useParams();
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);

  // Mock data for students
  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      const mockStudents = [
        { id: 1, name: 'John Doe', email: 'john@example.com', rollNumber: 'S001', course: 'Computer Science', phone: '123-456-7890', address: '123 Main St', dob: '2000-01-15' },
        { id: 2, name: 'Jane Smith', email: 'jane@example.com', rollNumber: 'S002', course: 'Mathematics', phone: '098-765-4321', address: '456 Oak Ave', dob: '1999-05-20' },
        { id: 3, name: 'Mike Johnson', email: 'mike@example.com', rollNumber: 'S003', course: 'Physics', phone: '555-123-4567', address: '789 Pine Rd', dob: '2001-03-10' },
      ];

      const foundStudent = mockStudents.find(s => s.id === parseInt(studentId));
      setStudent(foundStudent || mockStudents[0]); // Default to first student if not found
      setLoading(false);
    }, 1000);
  }, [studentId]);

  const downloadIDCard = async () => {
    const element = document.getElementById('id-card');
    if (element) {
      const canvas = await html2canvas(element);
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF();
      const imgWidth = 210; // A4 width in mm
      const pageHeight = 295; // A4 height in mm
      const imgHeight = canvas.height * imgWidth / canvas.width;
      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      pdf.save(`student-id-${studentId}.pdf`);
    }
  };

  if (loading) {
    return <div className="loading">Loading ID card...</div>;
  }

  if (!student) {
    return <div className="error">Student not found</div>;
  }

  return (
    <div className="id-card-preview-page">
      <div className="page-header">
        <h1>ID Card Preview</h1>
        <div className="button-group">
          <Link to="/dashboard/id-card" className="btn btn-secondary">
            Back to ID Cards
          </Link>
          <button onClick={downloadIDCard} className="btn btn-primary">
            Download ID Card
          </button>
        </div>
      </div>

      <div className="id-card-container">
        <div className="id-card" id="id-card">
          <div className="id-card-header">
            <div className="logo">
              <div className="logo-placeholder">Logo</div>
            </div>
            <h2>ABC UNIVERSITY</h2>
            <p>STUDENT IDENTITY CARD</p>
          </div>

          <div className="id-card-body">
            <div className="id-card-photo">
              <div className="photo-placeholder">Student Photo</div>
            </div>

            <div className="id-card-info">
              <div className="info-row">
                <span className="label">Name:</span>
                <span className="value">{student.name}</span>
              </div>
              <div className="info-row">
                <span className="label">Roll No:</span>
                <span className="value">{student.rollNumber}</span>
              </div>
              <div className="info-row">
                <span className="label">Course:</span>
                <span className="value">{student.course}</span>
              </div>
              <div className="info-row">
                <span className="label">Phone:</span>
                <span className="value">{student.phone}</span>
              </div>
              <div className="info-row">
                <span className="label">Email:</span>
                <span className="value">{student.email}</span>
              </div>
              <div className="info-row">
                <span className="label">DOB:</span>
                <span className="value">{student.dob}</span>
              </div>
            </div>
          </div>

          <div className="id-card-footer">
            <div className="signature">
              <p>Director</p>
            </div>
            <div className="valid-til">
              <p>Valid Till: Dec 2025</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IDCardPreview;