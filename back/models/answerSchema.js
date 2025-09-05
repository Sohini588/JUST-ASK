import mongoose from "mongoose";

const AnswerSchema=new mongoose.Schema({
    answer:{type:String,required:true},
    author:{type:mongoose.Schema.Types.ObjectId,ref:"User",required:true},
    
    like:[{type:mongoose.Schema.Types.ObjectId,ref:"User"}],
    dislike:[{type:mongoose.Schema.Types.ObjectId,ref:"User"}],

    question:{type:mongoose.Schema.Types.ObjectId,ref:"Question"},

    createAt:{type:Date,default:Date.now}
})

const Answer=mongoose.model("Answer",AnswerSchema); 

export default Answer; 