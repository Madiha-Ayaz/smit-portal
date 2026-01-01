import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const MarkAttendance = () => {
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [attendanceData, setAttendanceData] = useState({});
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedCourse, setSelectedCourse] = useState('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Mock data for students and courses
  useEffect(() => {
    // Simulate API calls
    setTimeout(() => {
      const mockStudents = [
        { id: 1, name: 'John Doe', rollNumber: 'S001' },
        { id: 2, name: 'Jane Smith', rollNumber: 'S002' },
        { id: 3, name: 'Mike Johnson', rollNumber: 'S003' },
        { id: 4, name: 'Sarah Williams', rollNumber: 'S004' },
      ];

      const mockCourses = [
        { id: 1, name: 'Computer Science', code: 'CS101' },
        { id: 2, name: 'Mathematics', code: 'MATH201' },
        { id: 3, name: 'Physics', code: 'PHYS101' },
      ];

      setStudents(mockStudents);
      setCourses(mockCourses);
      setLoading(false);

      // Initialize attendance data
      const initialAttendance = {};
      mockStudents.forEach(student => {
        initialAttendance[student.id] = 'present'; // Default to present
      });
      setAttendanceData(initialAttendance);
    }, 1000);
  }, []);

  const handleAttendanceChange = (studentId, status) => {
    setAttendanceData({
      ...attendanceData,
      [studentId]: status
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedCourse) {
      alert('Please select a course');
      return;
    }

    // In a real app, you would make an API call here
    // For this demo, we'll simulate a successful submission
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Navigate back to attendance list
      navigate('/dashboard/attendance');
    } catch (err) {
      alert('Failed to submit attendance. Please try again.');
    }
  };

  if (loading) {
    return <div className="loading">Loading attendance sheet...</div>;
  }

  return (
    <div className="mark-attendance-page">
      <div className="page-header">
        <h1>Mark Attendance</h1>
      </div>

      <form onSubmit={handleSubmit} className="attendance-form">
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="date">Date:</label>
            <input
              type="date"
              id="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="course">Course:</label>
            <select
              id="course"
              value={selectedCourse}
              onChange={(e) => setSelectedCourse(e.target.value)}
              required
            >
              <option value="">Select a course</option>
              {courses.map(course => (
                <option key={course.id} value={course.name}>
                  {course.name} ({course.code})
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="attendance-sheet">
          <h3>Students</h3>
          <table className="attendance-table">
            <thead>
              <tr>
                <th>Roll No.</th>
                <th>Name</th>
                <th>Present</th>
                <th>Absent</th>
                <th>Leave</th>
              </tr>
            </thead>
            <tbody>
              {students.map(student => (
                <tr key={student.id}>
                  <td>{student.rollNumber}</td>
                  <td>{student.name}</td>
                  <td>
                    <input
                      type="radio"
                      id={`present-${student.id}`}
                      name={`attendance-${student.id}`}
                      checked={attendanceData[student.id] === 'present'}
                      onChange={() => handleAttendanceChange(student.id, 'present')}
                    />
                    <label htmlFor={`present-${student.id}`}>Present</label>
                  </td>
                  <td>
                    <input
                      type="radio"
                      id={`absent-${student.id}`}
                      name={`attendance-${student.id}`}
                      checked={attendanceData[student.id] === 'absent'}
                      onChange={() => handleAttendanceChange(student.id, 'absent')}
                    />
                    <label htmlFor={`absent-${student.id}`}>Absent</label>
                  </td>
                  <td>
                    <input
                      type="radio"
                      id={`leave-${student.id}`}
                      name={`attendance-${student.id}`}
                      checked={attendanceData[student.id] === 'leave'}
                      onChange={() => handleAttendanceChange(student.id, 'leave')}
                    />
                    <label htmlFor={`leave-${student.id}`}>Leave</label>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="form-actions">
          <button type="button" onClick={() => navigate('/dashboard/attendance')} className="btn btn-secondary">
            Cancel
          </button>
          <button type="submit" className="btn btn-primary">
            Submit Attendance
          </button>
        </div>
      </form>
    </div>
  );
};

export default MarkAttendance;