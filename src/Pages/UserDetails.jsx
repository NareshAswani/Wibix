import React, { useContext, useState ,useEffect} from 'react';
import { useNavigate } from 'react-router-dom';
import { UserContext } from '../Pages/Context/UserContext';
import { Edit, Home, User, Settings, Lock, FileText, Info } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from "../components/ui/label";
import { Input } from '@/components/ui/input';
import LogoutButton from '../components/ui/LogoutButton';
import Sidebar from './Sidebar';
import  updateUser  from "../../src/Services/userService";


const countries = [
  { label: 'IN', flag: 'in', code: '+91' },
  { label: 'US', flag: 'us', code: '+1' },
];

function UserDetails() {
  const { userData } = useContext(UserContext);
  const [selectedCountry, setSelectedCountry] = useState('IN');
  const [dialCode, setDialCode] = useState("+91");
  const [isEditable, setIsEditable] = useState(false);
  const [formData, setFormData] = useState(userData);
  

 

  const handleSave = async () => {
    
    try {
      const response = await  updateUser(formData);
      if (response.success) {
        alert("Profile updated successfully!");
        updateUserContext(response.data);
        setIsEditable(false);
      } else {
        alert("Failed to update profile");
      }
    } catch (error) {
      alert("An error occurred");
    } finally {
      alert("Api Implemented Bhai");
    }
  };

  const handleChange = (e) =>{
    const {name, value}=e.target;
    setFormData({...formData, [name]:value})
  }

  const handleCountryChange = (value) => {
    const selected = countries.find((c) => c.label === value);
    if (selected) {
      setDialCode(selected.code);
      setSelectedCountry(selected.flag);
    }
  };


  return (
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
            { icon: <User className="w-5 h-5 mr-2" />, label: 'Profile' },
            { icon: <Settings className="w-5 h-5 mr-2" />, label: 'Account Details' },
            { icon: <Lock className="w-5 h-5 mr-2" />, label: 'Password' },
            { icon: <FileText className="w-5 h-5 mr-2" />, label: 'Licensing Information' },
            { icon: <Info className="w-5 h-5 mr-2" />, label: 'About Wibix' },
          ].map((tab, i) => (
            <div
              key={i}
              className="flex items-center cursor-pointer px-6 py-2 text-[#5D5D5D] hover:text-[#007BFF]"
            >
              {tab.icon}
              <span>{tab.label}</span>
            </div>
          ))}
        </div>

        {/* Profile Section */}
        <div className="w-[937px] h-[453px] mt-10 bg-white border rounded-lg border-[#E2E8F0] p-[30px] pb-[40px] flex flex-col gap-[50px]">
          {/* Header with Edit Button */}
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-xl font-semibold text-[#3C3C3C]">Profile</h2>
              <p className="mt-1 text-sm text-[#5D5D5D]">
                Manage your account details and customize your preferences
              </p>
            </div>

            {isEditable ? (
              <div className="flex gap-3">
                <button className="px-4 py-2 bg-green-600 text-white rounded-md" onClick={handleSave}>Save</button>
                <button
                  onClick={() => setIsEditable(!isEditable)}
                  className="px-4 py-2 bg-gray-300 text-gray-700 rounded-md"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#089A6D] border border-[#089A6D] rounded-md hover:bg-[#077c5a] transition"
                onClick={() => {
                    // setFormData({
                    //   fullName: `${userData.firstName} ${userData.lastName}`,
                    //   email: userData.email,
                    //   companyName: userData.companyName,
                    //   phone: userData.phone,
                    // });
                    setIsEditable(true);
                  }}
                  
              >
                <Edit size={16} />
                Edit Profile
              </button>
            )}
          </div>

          {/* Form */}
          <form>
            {/* Full Name and Email */}
            <div className="flex gap-6">
              <div className="flex-1">
                <label htmlFor="name" className="block text-sm text-[#5D5D5D]">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  className="w-full mt-2 p-1 border border-[#E2E8F0] rounded-md"
                  value={`${formData.firstName} ${formData.lastName}`}
                  readOnly={!isEditable}
                />
              </div>
              <div className="flex-1">
                <label htmlFor="email" className="block text-sm text-[#5D5D5D]">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="w-full mt-2 p-1 border border-[#E2E8F0] rounded-md"
                  value={formData.email}
                  readOnly={!isEditable}
                />
              </div>
            </div>

            {/* Company and Phone */}
            <div className="flex gap-6 mt-6">
              <div className="flex-1">
                <label htmlFor="company" className="block text-sm text-[#5D5D5D]">
                  Company
                </label>
                <input
                  type="text"
                  id="company"
                  name="companyName"
                  className="w-full mt-2 p-1 border border-[#E2E8F0] rounded-md"
                  onChange={handleChange}
                  value={formData.companyName}
                  readOnly={!isEditable}
                />
              </div>

              {/* <div className="flex-1">
                <label className="block text-sm text-zinc-600 mb-1">Phone Number</label>
                <div className="flex">
                  <Select
                    onValueChange={(value) => {
                      const selected = countries.find((c) => c.label === value);
                      if (selected) {
                        setSelectedCountry(selected.flag);
                      }
                    }}
                  >
                    <SelectTrigger className="w-[80px] h-10 rounded-l-md border px-3 text-sm">
                      <div className="flex items-center">
                        <img
                          src={`https://flagcdn.com/w40/${selectedCountry.toLowerCase()}.png`}
                          alt={selectedCountry}
                          className="w-5 h-5 mr-2 rounded-full"
                        />
                        {selectedCountry}
                      </div>
                    </SelectTrigger>
                    <SelectContent>
                      {countries.map((country) => (
                        <SelectItem key={country.label} value={country.label}>
                          <div className="flex items-center">
                            <img
                              src={`https://flagcdn.com/w40/${country.flag.toLowerCase()}.png`}
                              alt={country.label}
                              className="w-5 h-5 mr-2 rounded-full"
                            />
                            {country.label}
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Input
                    type="text"
                    name="phone"
                    value={formData.phone}
                    readOnly={!isEditable}
                    className="w-full h-10 rounded-r-md border px-4 text-sm"
                    onChange={handleChange}
                  />
                </div>
              </div> */}
                <div className="flex-1">
                <Label className="text-sm text-zinc-600 mb-1">
                  Phone Number<span className="text-red-500 ">*</span>
                </Label>
                <div className="flex">
                  <Select onValueChange={handleCountryChange}>
                    <SelectTrigger className="w-18 rounded-l-md h-10 p-1 text-sm">
                      <div className="flex items-center">
                        <img
                          src={`https://flagcdn.com/w40/${selectedCountry}.png`}
                          alt="flag"
                          className="w-5 h-5 mr-2 rounded-full"
                        />
                        {selectedCountry.toUpperCase()}
                      </div>
                    </SelectTrigger>
                    <SelectContent>
                      {countries.map((country) => (
                        <SelectItem key={country.label} value={country.label}>
                          <div className="flex items-center">
                            <img
                              src={`https://flagcdn.com/w40/${country.flag}.png`}
                              alt={country.label}
                              className="w-5 h-5 mr-2 rounded-full"
                            />
                            {country.label}
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <div className="flex items-center border rounded-r-md px-2 bg-white">
                    <span className="text-sm text-gray-700 mr-1 w-10">
                      {dialCode}
                    </span>
                    </div>
                    <Input
                    type="text"
                    name="phone"
                    value={formData.phone}
                    readOnly={!isEditable}
                    className="w-74  rounded-r-md border p-1  text-sm"
                    onChange={handleChange}
                  />

                </div>
               
              </div>

            </div>

            {/* Access and Status */}
            <div className="flex gap-6 mt-6">
              <div className="flex-1">
                <label className="block text-sm text-zinc-600 mb-1">Access</label>
                <Select onValueChange={(value) => console.log('access set to:', value)}>
                  <SelectTrigger className="w-full mt-2 p-1 border border-[#E2E8F0] rounded-md">
                    <SelectValue placeholder="Super Admin" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="retail">Super Admin</SelectItem>
                    <SelectItem value="service">Admin</SelectItem>
                    <SelectItem value="tech">Employee</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex-1">
                <label className="block text-sm text-zinc-600 mb-1">Status</label>
                <Select onValueChange={(value) => console.log('status set to:', value)}>
                  <SelectTrigger className="w-full mt-2 p-1 border border-[#E2E8F0] rounded-md">
                    <SelectValue placeholder="Active" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="inactive">Deactive</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Logout */}
            <div className="mt-6">
              <LogoutButton />
            </div>

            {/* Deactivate Account Link */}
            <div className="flex justify-end mt-6">
              <a href="#" className="text-red-600 text-sm font-medium hover:underline transition">
                Deactivate Account
              </a>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default UserDetails;
