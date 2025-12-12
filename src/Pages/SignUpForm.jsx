import React, { useContext } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import signupSchema from "../utils/validations/ValidationSchema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import welcomeImage from '../../public/WelcomeScreen.svg';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { UserContext } from "../Pages/Context/UserContext";
import countries from "../Constants/Countries";  

const fakeAuthAPI = {
  signup: (payload) =>
    new Promise((resolve) => {
      setTimeout(() => {
        console.log("Form data received: ", payload);
        resolve({ userId: "12345" });
      }, 1000);
    }),
};

function SignUpForm() {
  const { updateUserData } = useContext(UserContext); // Access the updateUserData function from context
  const navigate = useNavigate();
  const [selectedCountry, setSelectedCountry] = React.useState("IN");
  const [dialCode, setDialCode] = React.useState("+91");

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isValid },
  } = useForm({
    mode: "onChange",
    resolver: yupResolver(signupSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      password: "",
      confirmPassword: "",
      companyName: "",
      email: "",
      businessType: "",
      phone: "",
    },
  });

  const onSubmit = async (data) => {
    console.log("Form data on submit: ", data); // Log form data

    try {
      const signupPayload = {
        ...data,
        phone: `${dialCode}${data.phone}`,
      };

      // Update context with the form data
      updateUserData({
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        companyName: data.companyName,
        phone: signupPayload.phone,
      });

      const response = await fakeAuthAPI.signup(signupPayload);

      toast.success(`Signup successful! Your User ID is ${response.userId}`);
      setTimeout(() => {
        navigate("/otp-verification");
      }, 1000);
    } catch (error) {
      toast.error(error.message || "Signup failed");
    }
  };

  console.log("Is form valid:", isValid); 

  return (
    <div className="flex w-full gap-6">
      {/* Left Form */}
      <div className="flex-1 bg-white rounded-[12px] p-8 gap-5" style={{ width: "631px", height: "766px" }}>
        <div className="flex justify-center mb-4">
        <img src="../../public/logo.svg" alt="Logo" className="h-12" />

        </div>

        <div className="flex gap-2 my-4">
          <Button className="w-1/2 h-10 bg-zinc-500 text-white rounded-md shadow-md">Sign Up</Button>
          <Button
            className="w-1/2 h-10 bg-white text-zinc-500 border border-zinc-300 rounded-md shadow-md"
            onClick={() => navigate("/login")}
          >
            Login
          </Button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="border border-zinc-200 rounded-md shadow-sm px-6 py-6 space-y-6">
          <div className="text-center space-y-1">
            <h1 className="text-xl font-semibold text-zinc-800">Create your account</h1>
            <p className="text-sm text-zinc-500">Please fill in the information below</p>
          </div>

          <div className="flex gap-4">
            <div className="flex-1">
              <label className="block text-sm text-zinc-600 mb-1">First Name <span className="text-red-500 ml-1">*</span></label>
              <Input {...register("firstName")} maxLength={25} />
              {errors.firstName && <p className="text-red-500 text-sm mt-1">{errors.firstName.message}</p>}
            </div>
            <div className="flex-1">
              <label className="block text-sm text-zinc-600 mb-1">Last Name <span className="text-red-500 ml-1">*</span></label>
              <Input {...register("lastName")} maxLength={25} />
              {errors.lastName && <p className="text-red-500 text-sm mt-1">{errors.lastName.message}</p>}
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex-1">
              <label className="block text-sm text-zinc-600 mb-1">Create Password <span className="text-red-500 ml-1">*</span></label>
              <Input type="password" {...register("password")} />
              {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>}
            </div>
            <div className="flex-1">
              <label className="block text-sm text-zinc-600 mb-1">Confirm Password <span className="text-red-500 ml-1">*</span></label>
              <Input type="password" {...register("confirmPassword")} />
              {errors.confirmPassword && <p className="text-red-500 text-sm mt-1">{errors.confirmPassword.message}</p>}
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex-1">
               <label className="block text-sm text-zinc-600 mb-1">Work Email <span className="text-red-500 ml-1">*</span></label>
                  <Input {...register("email")} />
                  {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
            </div>
            <div className="flex-1">
              <label className="block text-sm text-zinc-600 mb-1">Phone Number</label>
              <div className="flex">
                <Select
                  onValueChange={(value) => {
                    const selected = countries.find((c) => c.label === value);
                    if (selected) {
                      setDialCode(selected.code);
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
                  type="tel"
                  className="w-full h-10 rounded-r-md border px-4 text-sm"
                  {...register("phone")}
                />
              </div>
              {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>}
            </div>
          </div>

          <div className="flex-1">
              <label className="block text-sm text-zinc-600 mb-1">Company Name <span className="text-red-500 ml-1">*</span></label>
              <Input {...register("companyName")} />
              {errors.companyName && <p className="text-red-500 text-sm mt-1">{errors.companyName.message}</p>}
          </div>

          <Button
            type="submit"
            className={`w-full h-10 text-white rounded-md shadow-md ${isValid ? "bg-green-600 hover:bg-green-700" : "bg-zinc-300"}`}
            disabled={!isValid}
          >
            Sign Up
          </Button>
        </form>
      </div>

      {/* Right Image */}
      <div className="flex-1 bg-blue-100">
        <img src={welcomeImage} alt="Welcome" className="w-full h-full object-cover" />
      </div>
    </div>
  );
}

export default SignUpForm;
