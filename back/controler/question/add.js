import Question from "../../models/questionSchema.js"

const add_question=async(req,res)=>{
const {question,key_word}=req.body;
try {
 
    const add=await Question.create({
        question:question,
        key_word:key_word,
        author:req.user._id 
    })

    res.status(201).json({message:"question post successfylly"});

} catch (error) {
    res.status(500).json({message:"internal server error"})
}
}

export default add_question