import {Router} from "express"
import add_answer from "../controler/answer/add.js";
import all_answer from "../controler/answer/all_answe.js";
import checkLogin from "../middleware/authMiddleware/checkLogIn.js";
import like_answer from "../controler/answer/like_answer.js";


const answerRout=Router();

answerRout.post("/add",checkLogin,add_answer);
answerRout.post("/all",all_answer);
answerRout.post("/like",checkLogin,like_answer)

export default answerRout;