import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import 'antd/dist/reset.css';
import LoginAnt from './components/LoginAnt.jsx';
import SignupAnt from './components/SignupAnt.jsx';
import StudentRegistrationAnt from './components/StudentRegistrationAnt.jsx';
import UserProfile from './components/UserProfile.jsx';
import CourseDetails from './components/CourseDetails.jsx';
import HomePage from './components/HomePage.jsx';
import StudentList from './components/StudentList.jsx';
import MainLayout from './components/MainLayout.jsx';
import { AuthProvider, useAuth } from './contexts/AuthContext';

// Protected route component
const ProtectedRoute = ({ children }) => {
  const { currentUser, loading } = useAuth();

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return currentUser ? children : <Navigate to="/login" />;
};

// Public route component
const PublicRoute = ({ children }) => {
  const { currentUser, loading } = useAuth();

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return !currentUser ? children : <Navigate to="/dashboard" />;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Routes>
            <Route path="/" element={<Navigate to="/login" />} />
            <Route path="/login" element={
              <PublicRoute>
                <LoginAnt />
              </PublicRoute>
            } />
            <Route path="/signup" element={
              <PublicRoute>
                <SignupAnt />
              </PublicRoute>
            } />
            <Route path="/dashboard" element={
              <ProtectedRoute>
                <MainLayout>
                  <HomePage />
                </MainLayout>
              </ProtectedRoute>
            }>
              <Route index element={<Navigate to="." />} />
            </Route>
            <Route path="/profile" element={
              <ProtectedRoute>
                <MainLayout>
                  <UserProfile />
                </MainLayout>
              </ProtectedRoute>
            } />
            <Route path="/course-details" element={
              <ProtectedRoute>
                <MainLayout>
                  <CourseDetails />
                </MainLayout>
              </ProtectedRoute>
            } />
            <Route path="/register" element={
              <ProtectedRoute>
                <MainLayout>
                  <StudentRegistrationAnt />
                </MainLayout>
              </ProtectedRoute>
            } />
            <Route path="/students" element={
              <ProtectedRoute>
                <MainLayout>
                  <StudentList />
                </MainLayout>
              </ProtectedRoute>
            } />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;