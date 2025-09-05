import jwt from "jsonwebtoken"
import User from "../../models/userSchema.js"

const checkLogin=async(req,res,next)=>{
   
    try{
        const token=req.cookies.token;
        if(!token){
             res.status(401).json({message:"you have to login first"})
        }
        const email=jwt.verify(token,process.env.SECRET)
        const is_valid=await User.findOne({email:email})
        if(is_valid){
            req.user=is_valid;
           
            next();
        }
        else{
            res.status(401).json({message:"you have to login first"})
        }
    }catch(error){
        res.status(500).json({message:"internal server error"})
    }
}
export default checkLogin;
