import mongoose from "mongoose"

const otp_verification_schema =mongoose.Schema({
    name:{type:String},
    email:{type:String,required:true},
    password:{type:String},
    otp:{type:Number,required:true},
    pourpouse:{type:String,required:true},
    createdAt: { type: Date, default: Date.now, expires: 120 } 
})

const otp_verification=mongoose.model("otp_verification",otp_verification_schema);

export default otp_verification;