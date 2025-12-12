import React, { useState, useRef } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import welcomeImage from '../../public/WelcomeScreen.svg';

export default function ForgotPassword() {
  const [otp, setOtp] = useState(["", "", "", ""]);
  const inputRefs = useRef([]);
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleChange = (value, index) => {
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    if (value && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleEmailChange = (e) => {
    setEmail(e.target.value);
  };

  const isOtpComplete = otp.every((digit) => digit !== "");
  const isEmailValid = email.includes("@");  // Simple email validation

  const handleSubmit = () => {
    if (isOtpComplete && isEmailValid) {
      navigate("/change-password");
    }
  };

  return (
    <div className="min-h-screen flex flex-wrap">
      {/* Left - Form Section */}
      <div className="w-full md:w-1/2 flex flex-col items-center justify-center px-4 py-6">
        {/* Logo */}
        <img src="../../public/logo.svg" alt="Logo" className="h-12" />

        {/* Bordered container */}
        <div className="w-[398px] border border-[#E4E4E7] p-6 rounded-xl shadow-sm flex flex-col gap-4">
          {/* Heading */}
          <h1 className="text-xl font-semibold text-center">Forgot Password</h1>

          {/* Email Input */}
          <div className="mb-4">
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
              Email <span className="text-red-500">*</span>
            </label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={handleEmailChange}
              placeholder="Enter your email"
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm"
              required
            />
          </div>

          {/* Subheading */}
          <p className="text-sm text-gray-500 text-center leading-tight">
            Enter the OTP sent to your registered email
          </p>

          {/* OTP Input */}
          <div className="flex justify-center space-x-0">
            {otp.map((value, index) => (
              <Input
                key={index}
                type="text"
                maxLength={1}
                value={value}
                onChange={(e) => handleChange(e.target.value, index)}
                ref={(el) => (inputRefs.current[index] = el)}
                className="w-10 h-10 text-center border border-gray-300 rounded-none focus-visible:ring-1 focus-visible:ring-gray-400 focus-visible:outline-none"
              />
            ))}
          </div>

          {/* Submit Button */}
          <Button
            className={`w-[350px] text-white text-sm font-medium shadow-sm mt-2 ${isOtpComplete && isEmailValid ? "bg-green-500 hover:bg-green-600" : "bg-[#71717A] hover:bg-[#52525B]"}`}
            size="sm"
            disabled={!isOtpComplete || !isEmailValid}
            onClick={handleSubmit}
          >
            Submit
          </Button>
        </div>

        {/* Terms & Privacy */}
        <div className="text-center text-sm text-muted-foreground mt-4 w-[286px] leading-tight">
          <span className="underline cursor-pointer">Terms of Service</span> and{" "}
          <span className="underline cursor-pointer">Privacy Policy</span>
        </div>
      </div>

      {/* Right Half - Welcome Image */}
      <div className="hidden md:block w-1/2">
        <div className="w-full h-full p-4 flex items-center justify-center">
          <img
            src={welcomeImage}
            alt="Welcome Graphic"
            className="w-full h-full object-contain rounded-[12px]" 
          />
        </div>
      </div>
    </div>
  );
}
