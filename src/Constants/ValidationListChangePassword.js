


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

  
  export default validationList;