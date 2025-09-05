import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { resendOtp, signupOtpVerification } from '../redux/slices/userAuthSlice';
import './OtpVerification.css';

function OtpVerification() {
  const [otp, setOtp] = useState("");
  const { is_user_login, is_user_auth_loding, user_auth_error, otpVerifingEmail } = useSelector((state) => state.userAuth);
  const dispatch = useDispatch();

  if (is_user_login) {
    return <Navigate to="/home" replace />;
  }

  if (otpVerifingEmail === "") {
    return <Navigate to="/user/login" replace />;
  }

  const handleSubmitOtp = () => {
    dispatch(signupOtpVerification({ email: otpVerifingEmail, otp }));
  };

  return (
    <div className="otp-page">
      <div className="otp-card">
        <h2 className="otp-title">OTP Verification</h2>
        <p className="otp-instruction">
          Check your email, we have sent a verification code to <b>{otpVerifingEmail}</b>
        </p>

        <div className="otp-input-wrapper">
          <input
            type="number"
            className="otp-input"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            placeholder="Enter 6-digit OTP"
          />
        </div>

        <div className="otp-buttons">
          <button
            className="otp-submit-btn"
            onClick={handleSubmitOtp}
            disabled={otp.length !== 6 || is_user_auth_loding}
          >
            {is_user_auth_loding ? "Verifying..." : "Submit"}
          </button>
          
          <button
            className="otp-resend-btn"
            onClick={() => dispatch(resendOtp({ email: otpVerifingEmail, pourpouse: "signup" }))}
          >
            Resend OTP
          </button>
        </div>

        {user_auth_error && <p className="otp-error">{user_auth_error}</p>}
      </div>
    </div>
  );
}

export default OtpVerification;
