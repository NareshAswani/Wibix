import React, { useState } from "react";
import { Search, X } from "lucide-react";  

const FilterUser = () => {
  
  const [isVisible, setIsVisible] = useState(true);

  
  const closeOverlay = () => {
    setIsVisible(false);
  };

  
  if (!isVisible) {
    return null;  
  }

  return (
    <div className="w-[546px] h-[296px] bg-white border border-[#E2E8F0] rounded-lg pb-[20px] shadow-[0px_1px_20px_0px_#00000026] relative">
     
      <div className="w-full h-[60px] p-[24px] border-b border-[#E8E8E8] flex items-center gap-[6px]">
        <span className="text-lg font-semibold">Filter</span>
      </div>

      
      <X 
        className="absolute top-[24px] right-[24px] text-[#A0AEC0] cursor-pointer" 
        size={20} 
        onClick={closeOverlay}  
      />

      
      <div className="w-full h-[1px] bg-[#E8E8E8]"></div>

     
      <div className="w-[499px] h-[40px] flex items-center gap-[6px] px-[12px] border border-[#E2E8F0] rounded-lg mt-[16px]">
        <Search className="text-[#A0AEC0]" size={20} />  
        <input
          type="text"
          placeholder="Search"
          className="w-full h-full bg-transparent outline-none text-sm text-[#4A5568]"
        />
      </div>

     
      <div className="w-[499px] h-[72px] mt-[20px] flex gap-[16px]">
        
        <div className="flex flex-col w-1/2">
          <label className="text-sm font-semibold text-[#4A5568] mb-[6px]">Access</label>
          <select className="border border-[#E2E8F0] rounded-lg h-[40px] px-[12px] bg-transparent">
            <option value="">
              <input type="checkbox" className="w-[20px] h-[20px] rounded-[6px] border border-[#A1A1AA] mr-[8px]" />
              Select
            </option>
            <option value="1">
              <input type="checkbox" className="w-[20px] h-[20px] rounded-[6px] border border-[#A1A1AA] mr-[8px]" />
              CXO
            </option>
            <option value="2">
              <input type="checkbox" className="w-[20px] h-[20px] rounded-[6px] border border-[#A1A1AA] mr-[8px]" />
              Security Admin
            </option>
            <option value="3">
              <input type="checkbox" className="w-[20px] h-[20px] rounded-[6px] border border-[#A1A1AA] mr-[8px]" />
              Analyst
            </option>
          </select>
        </div>

        
        <div className="flex flex-col w-1/2">
          <label className="text-sm font-semibold text-[#4A5568] mb-[6px]">Status</label>
          <select className="border border-[#E2E8F0] rounded-lg h-[40px] px-[12px] bg-transparent">
            <option value="0">
              <input type="checkbox" className="w-[20px] h-[20px] rounded-[6px] border border-[#A1A1AA] mr-[8px]" />
              Select
            </option>
            <option value="1">
              <input type="checkbox" className="w-[20px] h-[20px] rounded-[6px] border border-[#A1A1AA] mr-[8px]" />
              Active
            </option>
            <option value="2">
              <input type="checkbox" className="w-[20px] h-[20px] rounded-[6px] border border-[#A1A1AA] mr-[8px]" />
              Deactive
            </option>
          </select>
        </div>
      </div>

      
      <div className="w-[499px] mt-[20px] flex gap-[16px]">
        
        <button className="w-[71px] h-[40px] border border-[#E2E8F0] rounded-md py-2 px-4 bg-white flex justify-center items-center">
          Reset
        </button>

        
        <button className="w-[71px] h-[40px] border border-[#E2E8F0] rounded-md py-2 px-4 bg-[#089A6D] text-white flex justify-center items-center gap-[10px]">
          Apply
        </button>
      </div>
    </div>
  );
};

export default FilterUser;
