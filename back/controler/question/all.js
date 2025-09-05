import Question from "../../models/questionSchema.js";

const get_all_question=async(req,res)=>{
    const {page=1,limit=10}=req.body;
    let skip=( parseInt(page)-1)* parseInt(limit);
 try{
    const questions=await Question.aggregate([
        {$addFields:{likeCount:{$size:"$like"}}},
        {
        $lookup: {
          from: "users",              
          localField: "author",      
          foreignField: "_id",        
          as: "author"
        }
      },
      { $unwind: "$author" },

        { $sort: { likeCount: -1, createAt: -1 } },

        {$skip:skip},
        {$limit:limit}
    ])
    res.status(200).json({newData:questions})
 }catch(error){
     res.status(500).json({message:"internal server error"})
 }
}

export default get_all_question;