import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';

import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import FindCaretakers from './pages/FindCaretakers';
import CaretakerProfile from './pages/CaretakerProfile';
import OwnerDashboard from './pages/OwnerDashboard';
import CaretakerDashboard from './pages/CaretakerDashboard';
import MyPets from './pages/MyPets';
import CaretakerServices from './pages/CaretakerServices';
import CaretakerRequests from './pages/CaretakerRequests';
import Bookings from './pages/Bookings';
import Messages from './pages/Messages';
import Profile from './pages/Profile';
import About from './pages/About';
import HowItWorks from './pages/HowItWorks';

function App() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar />

      <main style={{ flex: 1 }}>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/find-caretakers" element={<FindCaretakers />} />
          <Route path="/caretaker/:id" element={<CaretakerProfile />} />
          <Route path="/about" element={<About />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Protected Owner Routes */}
          <Route
            path="/owner-dashboard"
            element={
              <ProtectedRoute allowedRoles={['owner']}>
                <OwnerDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/my-pets"
            element={
              <ProtectedRoute allowedRoles={['owner']}>
                <MyPets />
              </ProtectedRoute>
            }
          />

          {/* Protected Caretaker Routes */}
          <Route
            path="/caretaker-dashboard"
            element={
              <ProtectedRoute allowedRoles={['caretaker']}>
                <CaretakerDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/my-services"
            element={
              <ProtectedRoute allowedRoles={['caretaker']}>
                <CaretakerServices />
              </ProtectedRoute>
            }
          />
          <Route
            path="/caretaker-requests"
            element={
              <ProtectedRoute allowedRoles={['caretaker']}>
                <CaretakerRequests />
              </ProtectedRoute>
            }
          />

          {/* Protected Shared Routes (Both Owner & Caretaker) */}
          <Route
            path="/bookings"
            element={
              <ProtectedRoute>
                <Bookings />
              </ProtectedRoute>
            }
          />
          <Route
            path="/messages"
            element={
              <ProtectedRoute>
                <Messages />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />

          {/* Catch-all */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
