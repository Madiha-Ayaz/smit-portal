import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Attendance = () => {
  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dateFilter, setDateFilter] = useState(new Date().toISOString().split('T')[0]);
  const [courseFilter, setCourseFilter] = useState('');
  const [courses, setCourses] = useState([]);

  // Mock data for attendance and courses
  useEffect(() => {
    // Simulate API calls
    setTimeout(() => {
      const mockCourses = [
        { id: 1, name: 'Computer Science', code: 'CS101' },
        { id: 2, name: 'Mathematics', code: 'MATH201' },
        { id: 3, name: 'Physics', code: 'PHYS101' },
      ];

      const mockAttendance = [
        { id: 1, studentName: 'John Doe', courseName: 'Computer Science', date: '2023-01-15', status: 'Present' },
        { id: 2, studentName: 'Jane Smith', courseName: 'Mathematics', date: '2023-01-15', status: 'Absent' },
        { id: 3, studentName: 'Mike Johnson', courseName: 'Physics', date: '2023-01-15', status: 'Present' },
        { id: 4, studentName: 'John Doe', courseName: 'Computer Science', date: '2023-01-14', status: 'Present' },
        { id: 5, studentName: 'Jane Smith', courseName: 'Mathematics', date: '2023-01-14', status: 'Present' },
      ];

      setCourses(mockCourses);
      setAttendance(mockAttendance);
      setLoading(false);
    }, 1000);
  }, []);

  const filteredAttendance = attendance.filter(record => {
    const matchesDate = record.date === dateFilter;
    const matchesCourse = !courseFilter || record.courseName === courseFilter;
    return matchesDate && matchesCourse;
  });

  if (loading) {
    return <div className="loading">Loading attendance records...</div>;
  }

  return (
    <div className="attendance-page">
      <div className="page-header">
        <h1>Attendance Records</h1>
        <Link to="/dashboard/attendance/mark" className="btn btn-primary">
          Mark Attendance
        </Link>
      </div>

      <div className="filters">
        <div className="filter-group">
          <label htmlFor="dateFilter">Date:</label>
          <input
            type="date"
            id="dateFilter"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
          />
        </div>
        <div className="filter-group">
          <label htmlFor="courseFilter">Course:</label>
          <select
            id="courseFilter"
            value={courseFilter}
            onChange={(e) => setCourseFilter(e.target.value)}
          >
            <option value="">All Courses</option>
            {courses.map(course => (
              <option key={course.id} value={course.name}>
                {course.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="attendance-list">
        <table className="attendance-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Student</th>
              <th>Course</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredAttendance.map((record) => (
              <tr key={record.id}>
                <td>{record.id}</td>
                <td>{record.studentName}</td>
                <td>{record.courseName}</td>
                <td>{record.date}</td>
                <td>
                  <span className={`status ${record.status.toLowerCase()}`}>
                    {record.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Attendance;