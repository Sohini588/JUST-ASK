import jwt from "jsonwebtoken"
import User from "../../models/userSchema.js";

const is_login=async(req,res)=>{
    try{
        const token=req.cookies.token;
        if(!token){
            res.status(401).json({message:"user not login"})
        }
        const email=jwt.verify(token,process.env.SECRET)
        const user=await User.findOne({email:email})

        if(user){
          res.status(200).json({message:"user login",userInfo:user})
        }
        else{
            res.status(401).json({message:"user not login"})
        }
    }catch(error){
        res.status(500).json({message:"internal server error"})
    }
}
export default is_login;
