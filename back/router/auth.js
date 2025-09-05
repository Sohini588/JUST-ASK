import { Router } from "express";
import checkLogOut from "../middleware/authMiddleware/checkLogOut.js";
import send_signup_otp from "../controler/auth/send_signup_otp.js";
import Login from "../controler/auth/login.js";
import checkLogin from "../middleware/authMiddleware/checkLogIn.js";
import Logout from "../controler/auth/Logout.js";
import is_login from "../controler/auth/is_login.js";
import verify_signup_otp from "../controler/auth/verify_signup_otp.js";
import resend_otp from "../controler/auth/resend_otp.js";

const auth=Router();

auth.get("/",(req,res)=>res.send("welcome to auth page vai"))

auth.post("/signup",checkLogOut,send_signup_otp);
auth.post("/signup/verify",checkLogOut,verify_signup_otp);
auth.post("/login",checkLogOut,Login)
auth.post("/logout",checkLogin,Logout)
auth.get("/is_login",is_login)
auth.post("/resend_otp",resend_otp)

export default auth;