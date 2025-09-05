import Answer from "../../models/answerSchema.js";

const like_answer=async(req,res)=>{
    const answer_id=req.body.answer_id;
    try{
 const answer=await Answer.findById(answer_id);

 if(answer.like.includes(req.user._id)){
    answer.like=answer.like.filter(id=>id.toString() !== req.user._id.toString());
    await answer.save();
    res.status(200).json({message:"removed like"});
 }
 else{
   answer.like.push(req.user._id);
   await answer.save();
      res.status(200).json({message:"like"});
 }

    }catch(error){
  res.status(500).json({message:"internal server error"})
    }
}

export default like_answer