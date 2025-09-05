import { Router } from "express";
import checkLogin from "../middleware/authMiddleware/checkLogIn.js";
import all_info from "../controler/profile/all_info.js";

const profileRout=Router();

profileRout.get("/all_info",checkLogin,all_info);

export default profileRout;