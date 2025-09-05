import Answer from "../../models/answerSchema.js";
import Question from "../../models/questionSchema.js";

const all_info=async(req,res)=>{
const user_id=req.user._id.toString();
try {
    const user_questions=await Question.find({author:user_id});
    const user_answers=await Answer.find({author:user_id}).populate("question");
    res.status(200).json({user_answers,user_questions});
} catch (error) {
       res.status(500).json({message:"internal server error"})
}
}

export default all_info;