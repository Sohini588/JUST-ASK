import React from 'react'
import { Link, Navigate } from 'react-router-dom'
import * as Yup from "yup"
import {Formik,Field,ErrorMessage,Form}  from "formik"
import { useDispatch,useSelector } from 'react-redux'
import { signupOtp } from '../redux/slices/userAuthSlice'
import "./Signup.css"

const signUpSchema = Yup.object({
    username: Yup.string()
    .min(4,'name minimum 4 character')
    .max(20,"name maximum 20 character")
    .required('name is Required'),

    email: Yup.string()
    .email('enter a poper emial')
    .required('email is Required'),

    password: Yup.string()
    .min(4, 'password minimum 4 character')
    .max(20,"password maximum 20 character")
    .required('password is Required'),
  });

function SignUp() {
  const {is_user_login,is_user_auth_loding,user_auth_error,otpVerifingEmail} =useSelector((state)=>state.userAuth);
  const dispatch=useDispatch();

  if(is_user_login){
      return <Navigate to="/home" replace />;
  }
  if(otpVerifingEmail){
      return <Navigate to="/user/signup_verification" replace />;
  }

  return (
    <div className="signup-container">
      <div className="signup-card">
      <h2 className="signup-title">Create Account</h2>
        <Formik
          initialValues={{ username:"",email: '',password: ''}}
          validationSchema={signUpSchema}
          onSubmit={(values) => {
            dispatch(signupOtp(values));
          }}
        >
          <Form className="signup-form">
            <label className="signup-label">User Name</label>
            <Field name="username" type="text" className="signup-input" />
            <ErrorMessage name="username" component="p" className="signup-error" />

            <label className="signup-label">Email</label>
            <Field name="email" type="email" className="signup-input" />
            <ErrorMessage name="email" component="p" className="signup-error" />

            <label className="signup-label">Password</label>
            <Field name="password" type="text" className="signup-input" />
            <ErrorMessage name="password" component="p" className="signup-error" />
            
            <div className="signup-btn-wrapper">
              <button type="submit" disabled={is_user_auth_loding} className="signup-btn">
                {is_user_auth_loding ? "Sending OTP..." : "Sign Up"}
              </button>
            </div> 
          </Form>
        </Formik>
        {user_auth_error && <p className="signup-error">{user_auth_error}</p>}
        {is_user_auth_loding && <p className="signup-loading">Creating account...</p>}
      
      <p className="signup-footer">
        Already have an account? <Link to="/user/login" className="signup-link">Login</Link>
      </p>
      </div>

      
    </div>
  )
}

export default SignUp
