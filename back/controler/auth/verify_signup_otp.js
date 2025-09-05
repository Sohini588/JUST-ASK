import jwt from "jsonwebtoken"
import otp_verification from "../../models/otpSchema.js";
import User from "../../models/userSchema.js";
const verify_signup_otp=async(req,res)=>{
    const {email,otp}=req.body;
    try{
        const is_valide=await otp_verification.findOne({email:email,otp:otp,pourpouse:"signup"});

        if(is_valide){
           const user= await User.create({
                email:is_valide.email,
                password:is_valide.password,
                username:is_valide.name
            });
            await otp_verification.findOneAndDelete({email:is_valide.email,pourpouse:"signup"})
         
            const token=jwt.sign(is_valide.email,process.env.SECRET);

             res.cookie("token", token, {
                httpOnly: true,
                secure: false,       
                sameSite: "Lax",     
                maxAge: 7 * 24 * 60 * 60 * 1000, 
                });

                res.status(201).json({message:"acount created, login successfully",userInfo:user})
        }else{
           res.status(422).json({message:"otp not match"})
        }
    }catch(error){
      
        res.status(500).json({message:"internal server issue"})
    }

}

export default verify_signup_otp