import React, { useState } from "react";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "../components/ui/select";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { Label } from "../components/ui/label";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import Sidebar from "./Sidebar";
import { Home } from "lucide-react";

const countries = [
  { label: "India", code: "+91", flag: "in" },
  { label: "USA", code: "+1", flag: "us" },
  { label: "New Zealand", code: "+64", flag: "nz" },
  { label: "Germany", code: "+49", flag: "de" },
];

const schema = yup.object().shape({
  firstName: yup
    .string()
    .required("First Name is required")
    .max(25, "Max 25 characters allowed")
    .matches(/^[A-Za-z]+$/, "Only letters allowed"),
  lastName: yup
    .string()
    .required("Last Name is required")
    .max(25, "Max 25 characters allowed")
    .matches(/^[A-Za-z]+$/, "Only letters allowed"),
  email: yup.string().required("Email is required").email("Invalid email"),
  phone: yup
    .string()
    .required("Phone is required")
    .matches(/^\d{10}$/, "Enter a valid 10-digit phone number"),
  company: yup.string().required("Company is required"),
  status: yup.string().required("Status is required"),
  role: yup.string().required("Role is required"),
});

const EditUser = () => {
  const [selectedCountry, setSelectedCountry] = useState("in");
  const [dialCode, setDialCode] = useState("+91");

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      firstName: "John",
      lastName: "Doe",
      email: "john.doe@example.com",
      phone: "9876543210",
      company: "Acme Corp",
      status: "active",
      role: "Tenant Admin",
    },
  });

  const onSubmit = (data) => {
    console.log(data);
  };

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

      <div className="flex flex-col flex-1 px-6">
        <div className="flex items-center mb-6 border-b border-[#EDEDED] bg-white px-3 py-2 rounded-md w-[248px] h-[58px] mt-6">
          <Home className="w-5 h-5 text-[#5D5D5D]" />
          <h1 className="ml-3 text-xl font-semibold text-[#3C3C3C]">Edit User</h1>
        </div>

        <div className="relative bg-white border border-gray-300 rounded-md p-6 mt-[72px] max-w-[1110px]">
          <div className="absolute top-[-40px] right-0 flex gap-4">
            <Button variant="outline">Cancel</Button>
            <Button
              type="submit"
              form="editUserForm"
              className="bg-green-500 text-white"
            >
              Save
            </Button>
          </div>

          <h2 className="text-lg font-semibold mb-6">User Details</h2>

          <form onSubmit={handleSubmit(onSubmit)} id="editUserForm">
            <div className="grid grid-cols-3 gap-6 mb-6">
              <div>
                <Label className="text-sm text-zinc-600 mb-1">
                  First Name<span className="text-red-500 mr-1">*</span>
                </Label>
                <Input {...register("firstName")} />
                {errors.firstName && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.firstName.message}
                  </p>
                )}
              </div>
              <div>
                <Label className="text-sm text-zinc-600 mb-1">
                  <span className="text-red-500 mr-1">*</span>Last Name
                </Label>
                <Input {...register("lastName")} />
                {errors.lastName && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.lastName.message}
                  </p>
                )}
              </div>
              <div>
                <Label className="text-sm text-zinc-600 mb-1">
                  <span className="text-red-500 mr-1">*</span>Email
                </Label>
                <Input {...register("email")} />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.email.message}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-6 mb-6">
              <div>
                <Label className="text-sm text-zinc-600 mb-1">
                  <span className="text-red-500 mr-1">*</span>Phone Number
                </Label>
                <div className="flex">
                  <Select onValueChange={handleCountryChange}>
                    <SelectTrigger className="w-[100px] rounded-l-md h-10 px-3 text-sm">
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
                  <div className="flex items-center border rounded-r-md px-2 w-full bg-white">
                    <span className="text-sm text-gray-700 mr-1">
                      {dialCode}
                    </span>
                    <input
                      type="tel"
                      className="outline-none w-full text-sm"
                      {...register("phone")}
                    />
                  </div>
                </div>
                {errors.phone && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.phone.message}
                  </p>
                )}
              </div>

              <div>
                <Label className="text-sm text-zinc-600 mb-1">
                  <span className="text-red-500 mr-1">*</span>Company
                </Label>
                <Input {...register("company")} />
                {errors.company && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.company.message}
                  </p>
                )}
              </div>

              <div>
                <Label className="text-sm text-zinc-600 mb-1">
                  <span className="text-red-500 mr-1">*</span>Status
                </Label>
                <Select onValueChange={(val) => setValue("status", val)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="active">
                      <span className="flex items-center">
                        <span className="w-2 h-2 bg-green-500 rounded-full mr-2" />
                        Active
                      </span>
                    </SelectItem>
                    <SelectItem value="inactive">
                      <span className="flex items-center">
                        <span className="w-2 h-2 bg-red-500 rounded-full mr-2" />
                        Inactive
                      </span>
                    </SelectItem>
                  </SelectContent>
                </Select>
                {errors.status && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.status.message}
                  </p>
                )}
              </div>
            </div>

            <div className="w-1/3">
              <Label className="text-sm text-zinc-600 mb-1">
                <span className="text-red-500 mr-1">*</span>Role
              </Label>
              <Select onValueChange={(val) => setValue("role", val)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select Role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Tenant Admin">Tenant Admin</SelectItem>
                  <SelectItem value="Security Admin">Security Admin</SelectItem>
                  <SelectItem value="CXO">CXO</SelectItem>
                  <SelectItem value="Analyst">Analyst</SelectItem>
                </SelectContent>
              </Select>
              {errors.role && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.role.message}
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditUser;
