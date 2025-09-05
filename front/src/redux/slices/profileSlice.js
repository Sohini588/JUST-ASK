import { createSlice,createAsyncThunk} from "@reduxjs/toolkit";
import axios from "axios"


// # user auth er jono sob functions


export const user_all_info=createAsyncThunk("user_all_info",
    async(_,{rejectWithValue})=>{
        try{

            const response=await axios.get("http://localhost:3000/profile/all_info",{withCredentials:true});
         
            return response.data;
        }
        catch(error){
         
             return rejectWithValue(error.response?.data?.message || error.message || "something went wrong");
        }
        
    }
)


const profileSlice=createSlice({
    name:"profileSlice",
    initialState:{
        is_profile_loding:false,
        profile_error:"",
        userAllQuestions:[],
        userAllAnswers:[]
    },
   reducers:{
   
   },
    extraReducers:(builder)=>{
        builder.addCase(user_all_info.pending,(state)=>{
            state.is_profile_loding=true;
            state.profile_error="";
        })
        builder.addCase(user_all_info.fulfilled,(state,action)=>{
            state.is_profile_loding=false;
            state.profile_error="";
            state.userAllQuestions=action.payload.user_questions;
            state.userAllAnswers=action.payload.user_answers;
        })
        builder.addCase(user_all_info.rejected,(state,action)=>{
            state.is_question_loding=false;
            state.question_error=action.payload;
        })

    }
})


export default profileSlice.reducer
