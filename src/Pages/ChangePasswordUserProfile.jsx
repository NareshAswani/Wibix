import React, { useState, useContext } from 'react';
import Sidebar from './Sidebar';
import { useNavigate } from 'react-router-dom';
import { UserContext } from '../Pages/Context/UserContext';
import { Input } from "../components/ui/input";
import ToastOverlay from './ToastOverlay'; // ✅ Importing your ToastOverlay

import {
  Home,
  User,
  Settings,
  Lock,
  FileText,
  Info
} from 'lucide-react';

const ChangePasswordUserProfile = () => {
  const navigate = useNavigate();
  const { userData } = useContext(UserContext);
  const [selectedCountry, setSelectedCountry] = useState("IN");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showToast, setShowToast] = useState(false); // ✅ Toast state
  const [isChecked, setIsChecked] = useState(false);

  const hasOneDigit = (password.match(/\d/g) || []).length >= 1;
  const hasSpecialChar = /[^A-Za-z0-9]/.test(password);
  const passwordsMatch = password && confirmPassword && password === confirmPassword;
  const isLengthValid = password.length >= 8 && password.length <= 12;
  const allValid = isLengthValid && hasOneDigit && hasSpecialChar && passwordsMatch;

  const handleCheckboxChange = () => {
    setIsChecked(!isChecked);
  };

  const validationList = [
    {
      text: "Password must be between 8 and 12 characters long",
      valid: isLengthValid,
    },
    {
      text: "Password must contain at least 1 digits",
      valid: hasOneDigit,
    },
    {
      text: "Password must contain at least 1 special character",
      valid: hasSpecialChar,
    },
  ];

  const handleSave = () => {
    if (allValid) {
      setShowToast(true); // ✅ Show toast
      setTimeout(() => {
        setShowToast(false);
        navigate('/login'); // ✅ Navigate to login after toast timeout
      }, 3000); // 3 seconds toast duration
    }
  };

  return (
    <>
      {showToast && <ToastOverlay />} {/* ✅ Conditionally render ToastOverlay */}
      <div className="flex">
        <Sidebar />
        <div className="flex-1 p-6">
          {/* Heading */}
          <div className="flex items-center mb-6 border-b border-[#EDEDED] bg-white px-3 py-2 rounded-md w-[248px] h-[58px]">
            <Home className="w-5 h-5 text-[#5D5D5D]" />
            <h1 className="ml-3 text-xl font-semibold text-[#3C3C3C]">User Profile</h1>
          </div>

          {/* Tabs */}
          <div className="w-[1108px] h-[40px] mt-6 flex justify-between items-center">
            {[
              { icon: <User className="w-5 h-5 mr-2" />, label: "Profile" },
              { icon: <Settings className="w-5 h-5 mr-2" />, label: "Account Details" },
              { icon: <Lock className="w-5 h-5 mr-2" />, label: "Password" },
              { icon: <FileText className="w-5 h-5 mr-2" />, label: "Licensing Information" },
              { icon: <Info className="w-5 h-5 mr-2" />, label: "About Wibix" },
            ].map((tab, i) => (
              <div key={i} className="flex items-center cursor-pointer px-6 py-2 text-[#5D5D5D] hover:text-[#007BFF]">
                {tab.icon}
                <span>{tab.label}</span>
              </div>
            ))}
          </div>

          {/* Form */}
          <div className="w-[937px] mt-10 bg-white border rounded-lg border-[#E2E8F0] p-[30px] pb-[40px] flex flex-col gap-8">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-xl font-semibold text-[#3C3C3C]">Profile</h2>
                <p className="mt-1 text-sm text-[#5D5D5D]">
                  Manage your account details and customize your preferences
                </p>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={handleSave}
                  className={`px-4 py-2 text-white rounded-md ${allValid ? 'bg-green-600' : 'bg-gray-300 cursor-not-allowed'}`}
                  disabled={!allValid}
                >
                  Save
                </button>
                <button className="px-4 py-2 bg-gray-300 text-gray-700 rounded-md">
                  Cancel
                </button>
              </div>
            </div>

            {/* Password Inputs */}
            <div className="space-y-2">
              <label htmlFor="current-password" className="text-sm font-medium mb-1">
                Current Password <span className="text-red-500 ml-1">*</span>
              </label>
              <div className="relative">
                <Input
                  id="current-password"
                  type={showCurrentPassword ? "text" : "password"}
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  className="w-full pr-10"
                  placeholder="Enter current password"
                />
                <div
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer"
                  onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                />
              </div>
            </div>

            <div >
              <label htmlFor="new-password" className="text-sm font-medium text-left mb-1">
                New Password <span className="text-red-500 ml-1">*</span>
              </label>
              <div className="relative mb-1">
                <Input
                  id="new-password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pr-10"
                  placeholder="Enter new password"
                />
                <div
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer"
                  onClick={() => setShowPassword(!showPassword)}
                />
              </div>
            </div>

            <ul className="text-sm list-disc ml-5 space-y-1">
              {validationList.map((rule, index) => (
                <li
                  key={index}
                  className={`${rule.valid ? "text-green-600" : "text-gray-700"} transition-colors duration-200`}
                >
                  {rule.text}
                </li>
              ))}
            </ul>

            <div className="space-y-2">
              <label htmlFor="confirm-password" className="text-sm font-medium text-left mb-1">
                Confirm New Password <span className="text-red-500 ml-1">*</span>
              </label>
              <div className="relative">
                <Input
                  id="confirm-password"
                  type={showConfirmPassword ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className={`w-full pr-10 ${password && confirmPassword && !passwordsMatch ? "border border-red-500" : ""}`}
                />
                <div
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                />
              </div>
              {confirmPassword && (
                <p className={`text-sm mt-1 ${passwordsMatch ? "text-green-600" : "text-red-600"}`}>
                  <li>{passwordsMatch ? "Passwords match" : "Password doesn't match"}</li>
                </p>
              )}

            </div>
            <div className="flex items-center space-x-2">
      <input
        type="checkbox"
        checked={isChecked}
        onChange={handleCheckboxChange}
        className={`h-5 w-5 border-gray-300 rounded-sm ${isChecked ? "bg-green-500" : ""}`}
      />
      <label className="text-sm text-gray-700">
        Require all devices to sign in with new password
      </label>
    </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ChangePasswordUserProfile;
