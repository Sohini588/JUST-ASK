import Answer from "../../models/answerSchema.js";

const all_answer=async(req,res)=>{
    try {
        const {question_id}=req.body;
        const all=await Answer.find({question:question_id}).populate("author","_id username email");
         all.sort((a, b) => b.like.length - a.like.length)
        res.status(200).json({all:all});
    } catch (error) {
      res.status(500).json({message:"internal server error"})
    }
}

export default all_answer;