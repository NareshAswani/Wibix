import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import SignUpForm from './Pages/SignUpForm';
import LoginForm from './Pages/LoginForm';
import OTPVerificationScreen from './Pages/Otpscreen';
import ForgotPassword from './Pages/ForgotPassword';
import ChangePassword from './Pages/ChangePassword';
import Dashboard from './Pages/Dashboard';
import Sidebar from './Pages/Sidebar';
import UserProfile from './Pages/UserProfile';
import ChangePasswordUserProfile from '../src/Pages/ChangePasswordUserProfile';
import ToastScreen from './Pages/ToastOverlay';
import UserDetails from './Pages/UserDetails';
import UserManagement from './Pages/UserManagement';

import { Toaster } from "react-hot-toast";
import NotFound from './Pages/NotFound';

import { UserProvider } from '../src/Pages/Context/UserContext';
import CreateUser from './Pages/CreateUser';
import EditUser from './Pages/EditUser';
import FilterUser from './Pages/FilterUser';
const App = () => {
  return (
    <>
      <Toaster position="top-center" reverseOrder={false} />

      <UserProvider>
        <Router>
          <Routes>
            <Route path="/" element={<Navigate to="/signup" />} />

            <Route path="/signup" element={<SignUpForm />} />
            <Route path="/login" element={<LoginForm />} />
            <Route path="/otp-verification" element={<OTPVerificationScreen />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/change-password" element={<ChangePassword />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/sidebar" element={<Sidebar />} />
            {/* Added 'key' prop to ensure re-render */}
            <Route path="/user-profile" element={<UserProfile key="user-profile" />} />
            <Route path="/change-password-userprofile" element={<ChangePasswordUserProfile key="change-password-userprofile" />} />
            <Route path="/toast-screen" element={<ToastScreen />} />
            <Route path="/user-details" element={<UserDetails />} />
            <Route path="/settings" element={<UserManagement />} />
            <Route path="/user-management" element={<UserManagement />} />
            <Route path="/create-user" element={<CreateUser />} />
            <Route path="/edit-user" element={<EditUser />} />
            <Route path="/filter-user" element={<FilterUser />} />
           

            <Route path="*" element={<NotFound />} />
          </Routes>
        </Router>
      </UserProvider>
    </>
  );
}

export default App;
