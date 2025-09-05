import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken"
import User from "../../models/userSchema.js";


const Login=async(req,res)=>{
const {email,password}=req.body
try{
    const isPresent=await User.findOne({email:email})

    if(isPresent){
        const is_corect=await bcrypt.compare(password,isPresent.password);

        if(is_corect){
            const token=jwt.sign(isPresent.email,process.env.SECRET)
             res.cookie("token", token, {
                httpOnly: true,
                secure: false,       
                sameSite: "Lax",     
                maxAge: 7 * 24 * 60 * 60 * 1000,
                });
            res.status(200).json({message:"login successfylly",userInfo:isPresent})
        }
        else{
             res.status(401).json({message:"invalid email or password"})
        }
    }
    else{
        res.status(401).json({message:"invalid email or password"})
    }
}catch(error){
     res.status(500).json({message:"internal server error"})

}
}

export default Login