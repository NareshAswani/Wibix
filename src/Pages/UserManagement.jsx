import React, { useState } from "react";
import Sidebar from "../Pages/Sidebar"; // Already created Sidebar component
import DataTable from "../Pages/DataTable"; // Already created DataTable component
import { Home } from "lucide-react";
import { useNavigate } from "react-router-dom";
import FilterUser from "../Pages/FilterUser"; // Assuming you already have a FilterUser component

export default function UserManagement() {
  const [isFilterVisible, setIsFilterVisible] = useState(false); // State to control the visibility of the filter overlay
  const navigate = useNavigate();

  // Function to handle the "Search" button click to show the overlay
  const handleSearchClick = () => {
    setIsFilterVisible(true); // Show the filter overlay
  };

  // Function to close the overlay
  const closeFilterOverlay = () => {
    setIsFilterVisible(false); // Hide the filter overlay
  };

  return (
    <div className="flex bg-white w-full h-[800px] relative">
      {/* Sidebar Section */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex flex-col w-full">
        {/* Header Section */}
        <div className="flex items-center space-x-2">
          <Home size={20} className="text-gray-500" />
          <span className="text-gray-400">{">"}</span>
          <h2 className="text-gray-700 font-semibold text-base">Settings</h2>
        </div>

        {/* Tabs Section */}
        <div className="w-full h-[40px] mt-5 ml-6 flex justify-between items-center">
          <div className="flex space-x-6 text-sm font-medium">
            <button className="text-[#1A1A1A] border-b-2 border-[#1A1A1A] pb-1">All Users</button>
            <button className="text-[#6B7280] pb-1">Admins</button>
            <button className="text-[#6B7280] pb-1">Editors</button>
            <button className="text-[#6B7280] pb-1" onClick={() => navigate("/create-user")}>Create User</button>
            <button className="text-[#6B7280] pb-1" onClick={handleSearchClick}>Search</button>
          </div>
        </div>

        {/* Table Section */}
        <div className="w-full h-[339px] mt-6 ml-6 bg-white border border-[#E2E8F0] rounded-md px-[25px] pb-5 flex flex-col gap-5">
          <DataTable />
        </div>
      </div>

      {/* Filter User Overlay */}
      {isFilterVisible && (
        <div className="absolute top-0 left-0 w-full h-full flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-lg w-[500px] relative shadow-lg">
            <button onClick={closeFilterOverlay} className="absolute top-2 right-2 text-gray-500 font-semibold">
              X
            </button>
            <FilterUser />
          </div>
        </div>
      )}
    </div>
  );
}
