import Answer from "../../models/answerSchema.js"
import Question from "../../models/questionSchema.js";

const add_answer=async(req,res)=>{
    const {question_id, answer}=req.body;
    try{
        const add=await Answer.create({
            answer:answer,
            author:req.user._id,
            question:question_id
        })

        const question=await Question.findById(question_id)
        question.answer.push(add._id);
        await question.save();
        res.status(201).json({message:"answer post successfully",answer:add});
    }catch(error){
         res.status(500).json({message:"internal server error"})
    }
}

export default add_answer; 