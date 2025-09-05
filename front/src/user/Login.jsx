import React from 'react'
import "./Login.css"
import { Link, Navigate } from 'react-router-dom'
import * as Yup from "yup"
import {Formik,Field,ErrorMessage,Form}  from "formik"
import { useDispatch,useSelector } from 'react-redux'
import { login } from '../redux/slices/userAuthSlice'

const loginSchema = Yup.object({
    email: Yup.string().email('enter a valid email').required('email is Required'),
    password: Yup.string().required('password is Required')
});


function Login() {
  const {is_user_login,is_user_auth_loding,user_auth_error,otpVerifingEmail} =useSelector((state)=>state.userAuth);
  const dispatch=useDispatch();

  
  if(is_user_login){
    return <Navigate to="/home" replace />;
  }
    if(otpVerifingEmail){
        return <Navigate to="/user/signup_verification" replace />;
    }

  return (
    <div className="login-page">
      
      <div className="login-container">

        <h2 className="login-title">Login</h2>
        <Formik
          initialValues={{ email: '', password: '' }}
          validationSchema={loginSchema}
          onSubmit={(values) => {
             dispatch(login(values));
          }}
        >
          <Form className="login-form">
            <label>Email</label>
            <Field name="email" type="email" className="login-input" />
            <ErrorMessage name="email" component="p" className="error-message" />
            
            <label>Password</label>
            <Field name="password" type="password" className="login-input" />
            <ErrorMessage name="password" component="p" className="error-message" />

            <div className="button-container">
              <button type="submit" className="login-button" disabled={is_user_auth_loding}>
                { is_user_auth_loding ? "Login..." : "Login" }
              </button>
            </div> 
          </Form>
        </Formik>

        {user_auth_error && <p className="error-message">{user_auth_error}</p>}

        <p className="signup-text">
          Don't have an account? <Link to="/user/signup">Sign Up</Link>
        </p>
      </div>
    </div>
  )
}

export default Login
