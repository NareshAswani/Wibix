import React,{useState} from 'react';
import Sidebar from './Sidebar'; 
import { useContext } from 'react';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { useNavigate } from 'react-router-dom';
import {
  Home,
  User,
  Settings as SettingsIcon,
  Lock,
  FileText,
  Info,
  Edit
} from 'lucide-react';



const Settings = () => {

  const navigate = useNavigate();
    
  return (
    <div className="flex">
      
      <Sidebar />

      
      <div className="flex-1 p-6">
        
        <div className="flex items-center mb-6 border-b border-[#EDEDED] bg-white px-3 py-2 rounded-md w-[248px] h-[58px]">
          <Home className="w-5 h-5 text-[#5D5D5D]" />
          <h1 className="ml-3 text-xl font-semibold text-[#3C3C3C]">Settings</h1>
        </div>

       
        <div className="w-[1108px] h-[40px] mt-6 flex justify-between items-center">
          <div className="flex items-center cursor-pointer px-6 py-2 text-[#5D5D5D] hover:text-[#007BFF]">
            <User className="w-5 h-5 mr-2" />
            <span onClick={()=>navigate('/user-details')}>User Management</span>
          </div>
          <div className="flex items-center cursor-pointer px-6 py-2 text-[#5D5D5D] hover:text-[#007BFF]">
            <SettingsIcon className="w-5 h-5 mr-2" />
            <span>Sevice Provider</span>
          </div>
          <div className="flex items-center cursor-pointer px-6 py-2 text-[#5D5D5D] hover:text-[#007BFF]">
            <Lock className="w-5 h-5 mr-2" />
            <span onClick={()=>navigate('/change-password-userprofile')}>Scanning Job</span>
          </div>
          <div className="flex items-center cursor-pointer px-6 py-2 text-[#5D5D5D] hover:text-[#007BFF]">
            <FileText className="w-5 h-5 mr-2" />
            <span>Logs</span>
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

export default Settings;
