import Question from "../../models/questionSchema.js";

const search_question=async(req,res)=>{
    try{
        const search_line=req.body.search.trim();
        const questions=await Question.find({
            $text:{$search:search_line}
        }).populate("author","_id username email")
        
        questions.sort((x,y)=>y.like.length-x.like.length)
    res.status(200).json({result:questions})

 }catch(error){ 
     res.status(500).json({message:"internal server error"})
 } 
}

export default search_question;