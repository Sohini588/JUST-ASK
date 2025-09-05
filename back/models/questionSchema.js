import mongoose from "mongoose";

const QuestionSchema=new mongoose.Schema({
    question:{type:String,required:true},
    author:{type:mongoose.Schema.Types.ObjectId,ref:"User",required:true},
    key_word:[{type:String}],

    like:[{type:mongoose.Schema.Types.ObjectId,ref:"User"}],
    dislike:[{type:mongoose.Schema.Types.ObjectId,ref:"User"}],

    answer:[{type:mongoose.Schema.Types.ObjectId,ref:"Answer"}],

    createAt:{type:Date,default:Date.now}
})


QuestionSchema.index({ question: "text", key_word: "text" });

const Question=mongoose.model("Question",QuestionSchema);

export default Question;