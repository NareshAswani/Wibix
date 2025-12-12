import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useNavigate } from "react-router-dom";
import { loginSchema } from "../utils/validations/ValidationSchema"; // assumes schema now only validates email
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import welcomeImage from '../../public/WelcomeScreen.svg';
import { Eye, EyeOff } from "lucide-react";

function Login() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    setError,
    clearErrors,
    watch
  } = useForm({
    resolver: yupResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
    mode: "onChange", // This ensures that validation occurs on field change
  });

  const dummyUsers = [
    { email: "pranayaswani@gmail.com", password: "Testpass@123" },
    { email: "demo@wibix.com", password: "demo123" },
  ];

  const onSubmit = (data) => {
    const isValidUser = dummyUsers.some(
      (user) => user.email === data.email && user.password === data.password
    );

    if (isValidUser) {
      navigate("/dashboard");
    } else {
      setError("login", { message: "Invalid user credentials" });
    }
  };

  // Watch email and password inputs to check for changes
  const email = watch("email");
  const password = watch("password");

  const isButtonDisabled = !email || !password || !isValid;

  return (
    <div className="flex w-screen h-screen overflow-hidden">
      {/* Left Side - Login Form */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-8 bg-white">
        <div className="w-full max-w-[565px]">
          <div className="flex justify-center mb-8">
          <img src="../../public/logo.svg" alt="Logo" className="h-12" />
          </div>

          <div className="w-full mb-8">
      <Tabs defaultValue="signup" className="w-full">
        <TabsList className="grid grid-cols-2 w-full h-10">
          <TabsTrigger
            value="signup"
            onClick={() => navigate("/signup")}
            className="rounded-l-md border border-zinc-300 bg-zinc-100 text-zinc-900 hover:bg-white transition-all duration-200"
          >
            Sign Up
          </TabsTrigger>
          <TabsTrigger
            value="login"
            onClick={() => navigate("/login")}
            className="rounded-r-md border border-zinc-300 bg-zinc-100 text-zinc-900 hover:bg-white transition-all duration-200"
          >
            Login
          </TabsTrigger>
        </TabsList>
      </Tabs>
    </div>

          <form
            className="w-full border border-[#E4E4E7] rounded-md px-6 py-8 space-y-6 shadow-sm"
            onSubmit={handleSubmit(onSubmit)}
            noValidate
          >
            <div>
              <h2 className="text-2xl font-semibold text-zinc-900">Welcome Back</h2>
              <p className="text-sm text-zinc-500">Login to your Wibix account</p>
            </div>

            {/* Email */}
            <div className="space-y-2">
              <label className="text-sm text-zinc-700">
                Email <span className="text-red-500 ml-1">*</span>
              </label>
              <Input
                type="email"
                placeholder="Enter your email"
                className="h-[40px] w-full bg-white border border-[#E4E4E7] rounded-md px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-zinc-300"
                {...register("email")}
                onChange={(e) => {
                  clearErrors("login");
                  register("email").onChange(e);
                }}
              />
              {errors.email && (
                <p className="text-red-600 text-sm mt-1">{errors.email.message}</p>
              )}
            </div>

            {/* Password */}
            <div className="space-y-2 relative">
              <div className="flex justify-between items-center">
                <label className="text-sm text-zinc-700">
                  Password <span className="text-red-500 ml-1">*</span>
                </label>
                <a
                  href="#"
                  className="text-sm text-blue-600 hover:underline"
                  onClick={() => navigate("/forgot-password")}
                >
                  Forgot your password?
                </a>
              </div>
              <Input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                className="h-[40px] w-full bg-white border border-[#E4E4E7] rounded-md px-4 py-2 pr-10 text-sm focus:outline-none focus:ring-1 focus:ring-zinc-300"
                {...register("password")}
                onChange={(e) => {
                  clearErrors("login");
                  register("password").onChange(e);
                }}
              />
              <div
                className="absolute top-9 right-3 flex items-center cursor-pointer"
                onClick={() => setShowPassword((prev) => !prev)}
              >
                {!showPassword ? (
                  <EyeOff className="w-5 h-5 text-zinc-500" />
                ) : (
                  <Eye className="w-5 h-5 text-zinc-500" />
                )}
              </div>
              {errors.login && (
                <p className="text-red-600 text-sm mt-1">{errors.login.message}</p>
              )}
            </div>

            <Button
              type="submit"
              className={`w-full h-10 rounded-md shadow-md ${isButtonDisabled ? "bg-zinc-300 text-zinc-600" : "bg-green-500 text-white hover:bg-green-600"} transition-all duration-200`}
              disabled={isButtonDisabled}
            >
              Login
            </Button>
          </form>

          <p className="text-xs text-center text-zinc-500 mt-6">
            Terms of Service and Privacy Policy
          </p>
        </div>
      </div>

      {/* Right Side - Welcome Image */}
      <div className="hidden md:block md:w-1/2 h-full">
        <img
          src={welcomeImage}
          alt="Welcome Graphic"
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
}

export default Login;
