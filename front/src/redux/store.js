import {configureStore} from "@reduxjs/toolkit"
import userAuth from "./slices/userAuthSlice.js"
import Question from "./slices/questionSlice.js"
import Answer from "./slices/answerSlice.js"
import Profile from "./slices/profileSlice.js"

const store=configureStore({
    reducer:{
     userAuth:userAuth,
     Question:Question,
     Answer:Answer,
     Profile:Profile
    }
})

export default store