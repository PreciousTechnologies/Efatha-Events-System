import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './AuthContext';
import Login from './components/Login';
import Register from './components/Register';
import AdminLayout from './components/AdminLayout';
import RegistrantLayout from './components/RegistrantLayout';
import AdminDashboard from './components/AdminDashboard';
import RegistrantDashboard from './components/RegistrantDashboard';
import RegistrationForm from './components/RegistrationForm';
import Events from './components/Events';
import Registrations from './components/Registrations';
import UsersManagement from './components/UsersManagement';
import SystemSettings from './components/SystemSettings';
import './App.css';

// Protected Route component
const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/unauthorized" />;
  }

  return children;
};

// Main App component
function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="app">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/registration" element={<RegistrationForm />} />
            <Route
              path="/admin/*"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminLayout />
                </ProtectedRoute>
              }
            >
              <Route path="dashboard" element={<AdminDashboard />} />
              <Route path="events" element={<Events />} />
              <Route path="registrations" element={<Registrations />} />
              <Route path="users" element={<UsersManagement />} />
              <Route path="settings" element={<SystemSettings />} />
            </Route>
            <Route
              path="/registrant/*"
              element={
                <ProtectedRoute allowedRoles={['registrant']}>
                  <RegistrantLayout />
                </ProtectedRoute>
              }
            >
              <Route path="dashboard" element={<RegistrantDashboard />} />
              <Route path="registrations" element={<div>My Registrations</div>} />
              <Route path="events" element={<div>Available Events</div>} />
              <Route path="profile" element={<div>Profile</div>} />
              <Route path="settings" element={<div>Settings</div>} />
            </Route>
            <Route path="/" element={<Navigate to="/login" />} />
            <Route path="/unauthorized" element={<div>Unauthorized Access</div>} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
