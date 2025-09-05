import {Router} from "express"
import add_question from "../controler/question/add.js";
import get_all_question from "../controler/question/all.js";
import search_question from "../controler/question/search.js";
import question_like from "../controler/question/like.js";
import checkLogin from "../middleware/authMiddleware/checkLogIn.js";

const questionRout=Router();

questionRout.post("/add",checkLogin,add_question);
questionRout.post("/all",get_all_question)
questionRout.post("/search",search_question)
questionRout.post("/like",checkLogin,question_like)

export default questionRout;