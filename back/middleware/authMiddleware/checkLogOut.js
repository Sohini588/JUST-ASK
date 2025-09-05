const checkLogOut=async(req,res,next)=>{
    try{
        const token=req.cookies.token;
        if(token){
            res.status(401).json({message:"you are alredy login"})
        }
        else{
            next();
        }
    }catch(error){
        res.status(500).json({message:"internal server error"})
    }
}

export default checkLogOut