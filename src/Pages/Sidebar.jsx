import React from 'react';
import { useNavigate } from 'react-router-dom';

const Sidebar = () => {
    const navigate = useNavigate();
  return (
    <div className="w-[280px] h-[800px] flex flex-col justify-between border border-neutral-300 bg-white px-[16px] pt-[24px] pb-[24px]">
      
      <div className="flex items-center space-x-2">
        <div className="w-8 h-8 bg-gray-300 rounded-full" /> 
        <span className="text-lg font-semibold text-neutral-900">Wibix</span>
      </div>

      
      <div className="flex flex-col space-y-[24px] mt-8">
        {['Dashboard', 'Inventory', 'Compliance', 'Rules', 'Alerts', 'Reports', 'Settings'].map((item) => (
          <div key={item} className="flex items-center space-x-3">
           
            <div className="w-5 h-5 bg-gray-400 rounded-full" />
            <span className="text-base text-neutral-700" onClick={()=>navigate(`/${item.toLowerCase()}`)}>{item}</span>
          </div>
        ))}
      </div>

      
      <div className="w-[248px] h-[58px] bg-neutral-100 rounded-[6px] flex justify-between items-center px-[12px] py-[8px] mt-8">
        <span className="text-base text-neutral-800">Administrator</span>
        <div className="w-5 h-5 bg-gray-400 rounded-full" onClick={()=>navigate('/user-profile')} /> 
      </div>
    </div>
  );
};

export default Sidebar;