import express from "express"
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import  cors from "cors"
//routers
import auth from "./router/auth.js";
import questionRout from "./router/question.js";

//database
import mongoose from "mongoose";


// middeware
import checkLogin from "./middleware/authMiddleware/checkLogIn.js";
import answerRout from "./router/answer.js";
import profileRout from "./router/profile.js";


//actual code
const app=express();
dotenv.config()
app.use(express.json());
app.use(cookieParser());

//eta include korte hobe jokhn fontend die request korbo
app.use(cors({
  origin: "http://localhost:5173", 
  credentials: true
}));


//sob router 
app.get("/",(req,res)=>{
    res.send("welcome to the world again");
})

app.use("/user",auth);
app.use("/question",questionRout)
app.use("/answer",answerRout)
app.use("/profile",checkLogin,profileRout);

//data base conection
mongoose.connect("mongodb://localhost:27017/just_ask").then(()=>{
app.listen(3000,()=>{
    console.log("databse conect and then server start at : http://localhost:3000")
});
}).catch(err=>{
    console.log(err)
})

