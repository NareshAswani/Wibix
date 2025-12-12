import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Eye, EyeOff } from "lucide-react";
import { useNavigate } from "react-router-dom";
import welcomeImage from '../../public/WelcomeScreen.svg';
import toast from "react-hot-toast";
import { X } from "lucide-react";

export default function ChangePassword() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const navigate = useNavigate();

  const isLengthValid = password.length >= 8 && password.length <= 12;
  const hasTwoDigits = (password.match(/\d/g) || []).length >= 2;
  const hasSpecialChar = /[^A-Za-z0-9]/.test(password);
  const passwordsMatch = password && confirmPassword && password === confirmPassword;

  const allValid = isLengthValid && hasTwoDigits && hasSpecialChar && passwordsMatch;

  const validationList = [
    {
      text: "Password must be between 8 and 12 characters long",
      valid: isLengthValid,
    },
    {
      text: "Password must contain at least 2 digits",
      valid: hasTwoDigits,
    },
    {
      text: "Password must contain at least 1 special character",
      valid: hasSpecialChar,
    },
  ];

  

  const handleSubmit = (e) => {
    e.preventDefault();

    if (password === confirmPassword) {
      toast.custom((t) => (
        <div className="bg-white p-4 rounded-md shadow-lg border border-gray-300 w-[400px] relative">
          <button
            className="absolute top-2 right-2 text-gray-500 hover:text-black"
            onClick={() => toast.dismiss(t.id)}
          >
            <X size={16} />
          </button>
          <div className="space-y-1">
            <p className="text-sm font-semibold text-green-600">Password Changed</p>
            <p className="text-sm text-gray-800">
              Your password has been changed successfully. You can now log in.
            </p>
          </div>
        </div>
      ), {
        duration: Infinity,
        position: "top-center",
        id: "password-success-toast",
        container: document.getElementById("toast-container"),
      });

      setTimeout(() => {
        navigate("/login");
      }, 1000);
    } else {
      toast.custom((t) => (
        <div className="bg-white p-4 rounded-md shadow-lg border border-gray-300 w-[400px] relative">
          <button
            className="absolute top-2 right-2 text-gray-500 hover:text-black"
            onClick={() => toast.dismiss(t.id)}
          >
            <X size={16} />
          </button>
          <div className="space-y-1">
            <p className="text-sm font-semibold text-red-600">Passwords Don’t Match</p>
            <p className="text-sm text-gray-800">
              Please make sure both fields match and try again.
            </p>
          </div>
        </div>
      ), {
        duration: Infinity,
        position: "top-center",
        id: "password-fail-toast",
        container: document.getElementById("toast-container"),
      });
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side */}
      <div className="w-full md:w-1/2 flex flex-col items-center justify-center p-4">
      <img src="../../public/logo.svg" alt="Logo" className="h-12" />

        <div className="w-[398px] border border-gray-300 rounded-md p-6 space-y-4">
          <div>
            <h2 className="text-2xl font-semibold text-left">Change Password</h2>
            <p className="text-sm text-muted-foreground text-left mt-1">
              We'll send a link to your email to change your <br />
              password.
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            {/* New Password */}
            <div className="space-y-2">
              <label htmlFor="new-password" className="text-sm font-medium text-left mb-1">
                New Password <span className="text-red-500 ml-1">*</span>
              </label>
              <div className="relative">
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
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </div>
              </div>
            </div>

            {/* Validation List */}
            <ul className="text-sm list-disc ml-5 space-y-1">
              {validationList.map((rule, index) => (
                <li
                  key={index}
                  className={`${
                    rule.valid ? "text-green-600" : "text-gray-700"
                  } transition-colors duration-200`}
                >
                  {rule.text}
                </li>
              ))}
            </ul>

            {/* Confirm Password */}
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
                  className={`w-full pr-10 ${
                    password && confirmPassword && !passwordsMatch
                      ? "border border-red-500"
                      : ""
                  }`}
                />
                <div
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </div>
              </div>

              {confirmPassword && (
                <p
                  className={`text-sm mt-1 ${
                    passwordsMatch ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {passwordsMatch ? <li>Passwords match</li> : <li>Password doesn't match</li>}
                </p>
              )}
            </div>

            {/* Submit Button */}
            <Button
              onClick={handleSubmit}
              size="sm"
              className={`w-[350px] transition-all ${
                allValid ? "bg-green-600 hover:bg-green-700" : "bg-zinc-500"
              }`}
              disabled={!allValid}
              type="submit"
            >
              Submit
            </Button>
          </form>
        </div>

        <div className="text-center text-sm text-gray-500 mt-4">
          <span className="underline cursor-pointer text-blue-600">Terms of Service</span>{" "}
          and{" "}
          <span className="underline cursor-pointer text-blue-600">Privacy Policy</span>.
        </div>
      </div>

      {/* Right Side Image (updated styling here) */}
      <div className="hidden md:flex flex-1 items-center justify-center">
        <img
          src={welcomeImage}
          alt="Welcome Graphic"
          className="w-full h-screen object-cover"
        />
      </div>
    </div>
  );
}
