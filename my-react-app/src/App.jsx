import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { auth, onAuthStateChanged } from './lib/firebase';
import Login from './app/auth/login/Login';
import Register from './app/auth/register/Register';
import Dashboard from './app/dashboard/Dashboard';
import Students from './app/dashboard/students/Students';
import AddStudent from './app/dashboard/students/add/AddStudent';
import StudentDetail from './app/dashboard/students/student-detail/StudentDetail';
import Courses from './app/dashboard/courses/Courses';
import AddCourse from './app/dashboard/courses/add/AddCourse';
import Enrollments from './app/dashboard/enrollments/Enrollments';
import Attendance from './app/dashboard/attendance/Attendance';
import MarkAttendance from './app/dashboard/attendance/mark/MarkAttendance';
import IDCard from './app/dashboard/id-card/IDCard';
import GenerateIDCard from './app/dashboard/id-card/generate/GenerateIDCard';
import IDCardPreview from './app/dashboard/id-card/id-card-preview/IDCardPreview';

// Firebase authentication context
const AuthContext = React.createContext();

const AuthProvider = ({ children }) => {
  const [user, setUser] = React.useState(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const value = { user, loading };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = React.useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Protected route component
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return user ? children : <Navigate to="/login" />;
};

// Public route component
const PublicRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return !user ? children : <Navigate to="/dashboard" />;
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
                <Login />
              </PublicRoute>
            } />
            <Route path="/register" element={
              <PublicRoute>
                <Register />
              </PublicRoute>
            } />
            <Route path="/dashboard" element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }>
              <Route index element={<Navigate to="students" />} />
              <Route path="students" element={<Students />} />
              <Route path="students/add" element={<AddStudent />} />
              <Route path="students/:studentId" element={<StudentDetail />} />
              <Route path="courses" element={<Courses />} />
              <Route path="courses/add" element={<AddCourse />} />
              <Route path="enrollments" element={<Enrollments />} />
              <Route path="attendance" element={<Attendance />} />
              <Route path="attendance/mark" element={<MarkAttendance />} />
              <Route path="id-card" element={<IDCard />} />
              <Route path="id-card/generate" element={<GenerateIDCard />} />
              <Route path="id-card/:studentId" element={<IDCardPreview />} />
            </Route>
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
