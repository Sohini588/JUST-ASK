import Question from "../../models/questionSchema.js";

const question_like=async(req,res)=>{
    const question_id=req.body.question_id;
    try{
 const question=await Question.findById(question_id);

 if(question.like.includes(req.user._id)){
    question.like=question.like.filter(id=>id.toString() !== req.user._id.toString());
    await question.save();
    res.status(200).json({message:"removed like"});
 }
 else{
   question.like.push(req.user._id);
   await question.save();
      res.status(200).json({message:"like the question"});
 }

    }catch(error){
  res.status(500).json({message:"internal server error"})
    }
}

export default question_like