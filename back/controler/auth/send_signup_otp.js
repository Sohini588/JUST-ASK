import User from "../../models/userSchema.js";
import otp_verification from "../../models/otpSchema.js";
import bcrypt from "bcryptjs"
import send_otp from "../../util/send_otp.js";

const send_signup_otp=async(req,res)=>{
    const {username,email,password}=req.body;
  
    try {
          const is_email_exist=await User.findOne({email:email});
            if(is_email_exist){
                res.status(409).json({ message: "this email alredy have a acount" });
            }

          const is_name_exist=await User.findOne({username:username});
          

            if(is_name_exist){
               res.status(409).json({ message: "user name alredy used, try another name" });

            }

           const is_retry=await otp_verification.findOneAndDelete({email:email,pourpouse:"signup"});
          
        const otp = Math.floor(100000 + Math.random() * 900000);
        const send_obj={
            to:email,
            subject:"your verification code ",
            html:` <p> hi ${username}, your otp is : <b>${otp}</b></>`
        }
        await send_otp(send_obj)

        const hash=await bcrypt.hash(password,10);

        const store=await otp_verification.create({
            name:username,
            email:email,
            password:hash,
            otp:otp,
            pourpouse:"signup"
        })

        res.status(200).json({ message: "otp sended",email:email});


    } catch (error) {
        res.status(500).json({message:"internal server error"});
    }
}

export default send_signup_otp