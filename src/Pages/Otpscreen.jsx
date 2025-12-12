import { useState, useRef, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { X } from "lucide-react";
import welcomeImage from '../../public/WelcomeScreen.svg';
const VALID_OTP = "1234"; 

export default function OtpVerificationScreen() {
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [error, setError] = useState(""); // ✅ State for error message
  const inputRefs = useRef([]);
  const navigate = useNavigate();

  const handleChange = (value, index) => {
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    setError(""); 
    if (value && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleSubmit = () => {
    const enteredOtp = otp.join("");

    if (enteredOtp === VALID_OTP) {
      toast.custom((t) => (
        <div className="bg-white p-4 rounded-md shadow-lg border border-gray-300 w-[400px] relative">
          <button
            className="absolute top-2 right-2 text-gray-500 hover:text-black"
            onClick={() => toast.dismiss(t.id)}
          >
            <X size={16} />
          </button>
          <div className="space-y-1">
            <p className="text-sm font-semibold text-green-600">Sign Up successful</p>
            <p className="text-sm text-gray-800">
              Your account has been created. You can now log in and start exploring Wibix.
            </p>
          </div>
        </div>
      ), {
        duration: Infinity,
        position: "top-center",
        id: "signup-success-toast",
        container: document.getElementById("toast-container"),
      });

      setTimeout(() => {
        navigate("/login");
      }, 1000);
    } else {
      setError("OTP is Invalid"); 
    }
  };

  const isOtpComplete = otp.every((digit) => digit !== "");

  // Autofocus on the first OTP input on page load
  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  return (
    <div className="relative flex min-h-screen bg-white">
      <div id="toast-container" className="absolute top-12 z-50 flex justify-center w-full"></div>

      {/* Left Side: OTP Box */}
      <div className="flex flex-col items-center justify-start p-4 pt-28 w-full sm:w-1/2">
      <img src="../../public/logo.svg" alt="Logo" className="h-12" />

        <div className="w-[398px] border border-gray-200 rounded-xl p-6 shadow-md space-y-4">
          <div className="text-center space-y-1">
            <h2 className="text-xl font-semibold">Verify your email</h2>
            <p className="text-sm text-gray-600">Please enter the one-time password sent to your</p>
            <p className="text-sm font-medium text-gray-900">pranayaswani@gmail.com</p>
          </div>

          <h3 className="text-center text-base font-medium pt-4 pb-2">OTP</h3>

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

          {/* ✅ Error Message */}
          {error && (
            <p className="text-sm text-red-600 text-center mt-2">{error}</p>
          )}

          <button
            className={`w-[350px] h-10 text-white text-sm rounded-md shadow-sm mx-auto mt-4 ${isOtpComplete ? "bg-green-600" : "bg-gray-500 cursor-not-allowed"}`}
            onClick={handleSubmit}
            disabled={!isOtpComplete}
          >
            Submit
          </button>

          <p className="text-sm text-center text-gray-600 mt-2">
            Didn’t get the code?{" "}
            <span className="text-blue-600 underline cursor-pointer">Resend</span>
          </p>
        </div>

        <div className="mt-6 text-xs text-center text-gray-500 w-[286px] space-y-1">
          <p>By Clicking Sign Up, you agree to</p>
          <p>
            <span className="underline cursor-pointer text-blue-600">Terms of Service</span> and{" "}
            <span className="underline cursor-pointer text-blue-600">Privacy Policy</span>
          </p>
        </div>
      </div>
     

      {/* Right Side: Welcome Image */}
      <div className="hidden sm:block sm:w-1/2">
        <img src={welcomeImage} alt="Welcome" className="w-full h-full object-cover" />
      </div>
    </div>
  );
}
