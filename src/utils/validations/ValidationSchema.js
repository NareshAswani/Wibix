// validationSchema.js
import * as Yup from 'yup';

 const signupSchema = Yup.object().shape({
    firstName: Yup.string()
    .required('First name is required')
    .matches(/^[A-Za-z]+$/, 'First name must contain only letters'),
  
  lastName: Yup.string()
  .required('Last Name is required')
  .matches(/^[A-Za-z]+$/, 'Last name must contain only letters'),
  companyName: Yup.string()
  .required('Company Name is required'),    
  email: Yup.string().email('Invalid email').required('Email is required'),
  password: Yup.string()
  .min(8, 'Password should be at least 8 characters')
  .matches(/[^A-Za-z0-9]/, 'Password must contain at least one special character')
  .matches(/\d.*\d/, 'Password must contain at least two numeric digits')
  .required('Password is required'), 
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('password'), null], 'Passwords must match')
    .required('Confirm Password is required'),
});


export const loginSchema = Yup.object().shape({
    email: Yup.string().email('Invalid email').required('Email is required'),
       
  });
export default signupSchema;