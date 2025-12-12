import React,{useState} from 'react';
import Sidebar from './Sidebar'; // adjust path as per your folder structure
import { useContext } from 'react';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { useNavigate } from 'react-router-dom';
import {
  Home,
  User,
  Settings,
  Lock,
  FileText,
  Info,
  Edit
} from 'lucide-react';



const UserProfile = () => {

  const navigate = useNavigate();
    
  return (
    <div className="flex">
      {/* Sidebar Component */}
      <Sidebar />

      {/* Right Content (User Profile Screen) */}
      <div className="flex-1 p-6">
        {/* User Profile Heading */}
        <div className="flex items-center mb-6 border-b border-[#EDEDED] bg-white px-3 py-2 rounded-md w-[248px] h-[58px]">
          <Home className="w-5 h-5 text-[#5D5D5D]" />
          <h1 className="ml-3 text-xl font-semibold text-[#3C3C3C]">User Management</h1>
        </div>

        {/* Tab Section */}
        <div className="w-[1108px] h-[40px] mt-6 flex justify-between items-center">
          <div className="flex items-center cursor-pointer px-6 py-2 text-[#5D5D5D] hover:text-[#007BFF]" onClick={()=>navigate('/user-details')}>
            <User className="w-5 h-5 mr-2" />
            <span >Profile</span>
          </div>
          <div className="flex items-center cursor-pointer px-6 py-2 text-[#5D5D5D] hover:text-[#007BFF]">
            <Settings className="w-5 h-5 mr-2" />
            <span>Account Details</span>
          </div>
          <div className="flex items-center cursor-pointer px-6 py-2 text-[#5D5D5D] hover:text-[#007BFF]"  onClick={()=>navigate('/change-password-userprofile')}>
            <Lock className="w-5 h-5 mr-2" />
            <span>Password</span>
          </div>
          <div className="flex items-center cursor-pointer px-6 py-2 text-[#5D5D5D] hover:text-[#007BFF]">
            <FileText className="w-5 h-5 mr-2" />
            <span>Licensing Information</span>
          </div>
          <div className="flex items-center cursor-pointer px-6 py-2 text-[#5D5D5D] hover:text-[#007BFF]">
            <Info className="w-5 h-5 mr-2" />
            <span>About Wibix</span>
          </div>
        </div>

      </div>
    </div>
  );
};

export default UserProfile;
