import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { addDocument } from '../lib/firestore-utils';
import { generateStudentId } from '../utils/studentIdGenerator';
import StudentIdCard from './StudentIdCard';
import { useAuth } from '../contexts/AuthContext';
import '../styles/StudentRegistrationForm.css';

const StudentRegistrationForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    fatherName: '',
    age: '',
    courseName: '',
    timing: '',
    email: '',
    phone: '',
    address: ''
  });

  const [dateOfBirth, setDateOfBirth] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [registeredStudent, setRegisteredStudent] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic validation
    if (!formData.name || !formData.fatherName || !formData.age || !formData.courseName || !formData.timing) {
      setError('Please fill in all required fields');
      return;
    }

    setIsSubmitting(true);
    setError('');

    try {
      // Generate unique student ID
      const studentId = generateStudentId();

      // Prepare student data
      const studentData = {
        studentId,
        name: formData.name,
        fatherName: formData.fatherName,
        age: parseInt(formData.age),
        courseName: formData.courseName,
        timing: formData.timing,
        email: formData.email,
        phone: formData.phone,
        address: formData.address,
        dateOfBirth: dateOfBirth ? dateOfBirth.toISOString() : null,
        registrationDate: new Date().toISOString(),
        status: 'active'
      };

      // Add student data to Firestore
      await addDocument('students', studentData);

      // Store the registered student data to show the ID card
      const registeredStudentData = {
        studentId,
        name: formData.name,
        fatherName: formData.fatherName,
        age: parseInt(formData.age),
        courseName: formData.courseName,
        timing: formData.timing,
        email: formData.email,
        phone: formData.phone,
        address: formData.address,
        dateOfBirth: dateOfBirth ? dateOfBirth.toISOString() : null,
        registrationDate: new Date().toISOString(),
        status: 'active'
      };

      setRegisteredStudent(registeredStudentData);
      setSuccess(true);

      // Reset form after a delay to allow ID card to be shown
      setTimeout(() => {
        setFormData({
          name: '',
          fatherName: '',
          age: '',
          courseName: '',
          timing: '',
          email: '',
          phone: '',
          address: ''
        });
        setDateOfBirth(null);
        setSuccess(false);
        setRegisteredStudent(null);
      }, 10000); // Reset form after 10 seconds to allow user to see the ID card
    } catch (err) {
      setError('Error submitting form: ' + err.message);
      console.error('Error adding student:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="registration-form-container">
      <div className="registration-form-card">
        <h1 className="registration-form-title">
          Student Registration Form
        </h1>

        {error && (
          <div className="registration-form-error">
            {error}
          </div>
        )}

        {success && (
          <div className="registration-form-success">
            Student registered successfully!
          </div>
        )}

        {registeredStudent && (
          <div className="mt-6">
            <StudentIdCard studentData={registeredStudent} />
            <div className="registration-actions">
              <p className="success-message">Congratulations! You're enrolled in the {registeredStudent.courseName} course.</p>
              <Link to="/course-details" className="view-course-btn-link">
                View Course Details
              </Link>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="registration-form-grid">
            <div>
              <label htmlFor="name" className="registration-form-label">
                Student Name *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="registration-form-input"
              />
            </div>

            <div>
              <label htmlFor="fatherName" className="registration-form-label">
                Father's Name *
              </label>
              <input
                type="text"
                id="fatherName"
                name="fatherName"
                value={formData.fatherName}
                onChange={handleChange}
                required
                className="registration-form-input"
              />
            </div>

            <div>
              <label htmlFor="age" className="registration-form-label">
                Age *
              </label>
              <input
                type="number"
                id="age"
                name="age"
                value={formData.age}
                onChange={handleChange}
                required
                min="1"
                max="100"
                className="registration-form-input"
              />
            </div>

            <div>
              <label htmlFor="dateOfBirth" className="registration-form-label">
                Date of Birth
              </label>
              <input
                type="date"
                id="dateOfBirth"
                value={dateOfBirth ? new Date(dateOfBirth).toISOString().split('T')[0] : ''}
                onChange={(e) => setDateOfBirth(new Date(e.target.value))}
                className="registration-form-input"
              />
            </div>

            <div className="md-col-span-2">
              <label htmlFor="courseName" className="registration-form-label">
                Course Name *
              </label>
              <input
                type="text"
                id="courseName"
                name="courseName"
                value={formData.courseName}
                onChange={handleChange}
                required
                className="registration-form-input"
              />
            </div>

            <div>
              <label htmlFor="timing" className="registration-form-label">
                Timing *
              </label>
              <select
                id="timing"
                name="timing"
                value={formData.timing}
                onChange={handleChange}
                required
                className="registration-form-select"
              >
                <option value="">Select Timing</option>
                <option value="Morning">Morning (9:00 AM - 12:00 PM)</option>
                <option value="Afternoon">Afternoon (1:00 PM - 4:00 PM)</option>
                <option value="Evening">Evening (5:00 PM - 8:00 PM)</option>
              </select>
            </div>

            <div>
              <label htmlFor="email" className="registration-form-label">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="registration-form-input"
              />
            </div>

            <div>
              <label htmlFor="phone" className="registration-form-label">
                Phone Number
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="registration-form-input"
              />
            </div>

            <div className="md-col-span-2">
              <label htmlFor="address" className="registration-form-label">
                Address
              </label>
              <textarea
                id="address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                rows="3"
                className="registration-form-textarea"
              />
            </div>
          </div>

          <div className="registration-form-button-container">
            <button
              type="submit"
              disabled={isSubmitting}
              className="registration-form-button"
            >
              {isSubmitting ? 'Registering...' : 'Register Student'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default StudentRegistrationForm;