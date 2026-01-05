import React, { useState, useEffect } from 'react';

const Enrollments = () => {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [formData, setFormData] = useState({
    studentId: '',
    courseId: ''
  });
  const [showForm, setShowForm] = useState(false);

  // Mock data for enrollments, students, and courses
  useEffect(() => {
    // Simulate API calls
    setTimeout(() => {
      const mockEnrollments = [
        { id: 1, studentName: 'John Doe', studentId: 1, courseName: 'Computer Science', courseId: 1, date: '2023-01-15' },
        { id: 2, studentName: 'Jane Smith', studentId: 2, courseName: 'Mathematics', courseId: 2, date: '2023-01-16' },
        { id: 3, studentName: 'Mike Johnson', studentId: 3, courseName: 'Physics', courseId: 3, date: '2023-01-17' },
      ];

      const mockStudents = [
        { id: 1, name: 'John Doe', rollNumber: 'S001' },
        { id: 2, name: 'Jane Smith', rollNumber: 'S002' },
        { id: 3, name: 'Mike Johnson', rollNumber: 'S003' },
      ];

      const mockCourses = [
        { id: 1, name: 'Computer Science', code: 'CS101' },
        { id: 2, name: 'Mathematics', code: 'MATH201' },
        { id: 3, name: 'Physics', code: 'PHYS101' },
      ];

      setEnrollments(mockEnrollments);
      setStudents(mockStudents);
      setCourses(mockCourses);
      setLoading(false);
    }, 1000);
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (!formData.studentId || !formData.courseId) {
      alert('Please select both student and course');
      return;
    }

    // In a real app, you would make an API call here
    // For this demo, we'll simulate a successful enrollment
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Add to enrollments list (in a real app, this would come from the API)
      const newEnrollment = {
        id: enrollments.length + 1,
        studentName: students.find(s => s.id === parseInt(formData.studentId))?.name || 'Unknown',
        studentId: parseInt(formData.studentId),
        courseName: courses.find(c => c.id === parseInt(formData.courseId))?.name || 'Unknown',
        courseId: parseInt(formData.courseId),
        date: new Date().toISOString().split('T')[0]
      };

      setEnrollments([...enrollments, newEnrollment]);
      setFormData({ studentId: '', courseId: '' });
      setShowForm(false);
    } catch (err) {
      alert('Failed to enroll student. Please try again.');
    }
  };

  if (loading) {
    return <div className="loading">Loading enrollments...</div>;
  }

  return (
    <div className="enrollments-page">
      <div className="page-header">
        <h1>Student Enrollments</h1>
        <button onClick={() => setShowForm(!showForm)} className="btn btn-primary">
          {showForm ? 'Cancel' : 'Enroll Student'}
        </button>
      </div>

      {showForm && (
        <div className="enrollment-form">
          <h3>Enroll Student in Course</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="studentId">Select Student</label>
                <select
                  id="studentId"
                  name="studentId"
                  value={formData.studentId}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select a student</option>
                  {students.map(student => (
                    <option key={student.id} value={student.id}>
                      {student.name} ({student.rollNumber})
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="courseId">Select Course</label>
                <select
                  id="courseId"
                  name="courseId"
                  value={formData.courseId}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select a course</option>
                  {courses.map(course => (
                    <option key={course.id} value={course.id}>
                      {course.name} ({course.code})
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                Enroll Student
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="enrollments-list">
        <table className="enrollments-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Student</th>
              <th>Course</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {enrollments.map((enrollment) => (
              <tr key={enrollment.id}>
                <td>{enrollment.id}</td>
                <td>{enrollment.studentName}</td>
                <td>{enrollment.courseName}</td>
                <td>{enrollment.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Enrollments;