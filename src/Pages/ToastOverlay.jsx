// components/ToastOverlay.jsx
import React, { useEffect } from "react";
import { CheckCircle } from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const ToastOverlay = ({ onComplete }) => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      if (onComplete) onComplete();
      navigate("/login");
    }, 2000);

    return () => clearTimeout(timer);
  }, [navigate, onComplete]);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="relative w-[450px] h-[263px] bg-white border border-[#8A8A8A] rounded-[6px] flex flex-col items-center justify-center gap-[10px]"
      >
        {/* Tick Icon */}
        <div className="absolute -top-[32px]">
          <div className="w-[64px] h-[64px] bg-[#28D08A] border-[3px] border-white rounded-full flex items-center justify-center">
            <CheckCircle className="text-white w-[36px] h-[36px]" />
          </div>
        </div>

        {/* Toast Content */}
        <div className="w-[315px] h-[80px] flex flex-col items-center justify-center gap-[10px] mt-[40px]">
          <h2 className="w-[233px] h-[36px] text-[30px] leading-[30px] font-semibold font-inter text-white text-center bg-[#3F4254] px-2 py-1 rounded">
            Password Reset
          </h2>
          <p className="w-[315px] h-[34px] bg-[#686868] text-white text-[14px] leading-[14px] font-normal font-inter text-center px-2 py-2 rounded">
            Password reset is completed. Please login with your new password.
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default ToastOverlay;
