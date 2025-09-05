
import otp_verification from "../../models/otpSchema.js";

import send_otp from "../../util/send_otp.js";

const resend_otp=async(req,res)=>{
    const {email,pourpouse}=req.body;
    try {
        const otp = Math.floor(100000 + Math.random() * 900000);
        const send_obj={
            to:email,
            subject:"your verification code ",
            html:` <p> your new otp is : <b>${otp}</b></>`
        }
        await send_otp(send_obj)
      
        const update=await otp_verification.findOneAndUpdate(
            {email:email,pourpouse:pourpouse},
            {$set:{otp:otp}},
            {new:true}
        )
       
        if(update){
            res.status(200).json({ message: "otp resend success fully",email:email});
        }else{
            res.status(422).json({message:"something went wrong"});
        }


    } catch (error) {
        res.status(500).json({message:"internal server error"});
    }
}

export default resend_otp