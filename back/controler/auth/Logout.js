
const Logout=async (req,res)=>{
try{
await res.clearCookie("token", {
    httpOnly: true,
    sameSite: "None",
    secure: true     
  });

  res.status(200).json({message:"logout successfylly "})

}catch(error){
 
res.status(500).json({message:"internal server error"})
}
}

export default Logout