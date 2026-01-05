import React from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../App';
import { auth, signOut } from '../../lib/firebase';

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate('/login');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <div className="dashboard">
      <nav className="sidebar">
        <div className="sidebar-header">
          <h3>Attendance System</h3>
        </div>
        <ul className="nav-menu">
          <li>
            <Link to="/dashboard/students">Students</Link>
          </li>
          <li>
            <Link to="/dashboard/courses">Courses</Link>
          </li>
          <li>
            <Link to="/dashboard/enrollments">Enrollments</Link>
          </li>
          <li>
            <Link to="/dashboard/attendance">Attendance</Link>
          </li>
          <li>
            <Link to="/dashboard/attendance/mark">Mark Attendance</Link>
          </li>
          <li>
            <Link to="/dashboard/id-card">ID Cards</Link>
          </li>
          <li>
            <Link to="/dashboard/id-card/generate">Generate ID Card</Link>
          </li>
        </ul>
        <div className="user-info">
          <p>Welcome, {user?.displayName || user?.email}</p>
          <button onClick={handleLogout} className="btn btn-logout">
            Logout
          </button>
        </div>
      </nav>
      <main className="dashboard-content">
        <Outlet />
      </main>
    </div>
  );
};

export default Dashboard;