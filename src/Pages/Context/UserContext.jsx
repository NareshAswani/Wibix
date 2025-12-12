import React, { createContext, useState } from "react";

// 1. Create the context
export const UserContext = createContext();

// 2. Create a provider component
export const UserProvider = ({ children }) => {
  const [userData, setUserData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    companyName: "",
    phone: "",
    dialCode: "+91",
  });

  // Function to update the user data from anywhere in the app
  const updateUserData = (newUserData) => {
    setUserData((prev) => ({
      ...prev,
      ...newUserData,
    }));
  };

  return (
    <UserContext.Provider value={{ userData, updateUserData }}>
      {children}
    </UserContext.Provider>
  );
};
