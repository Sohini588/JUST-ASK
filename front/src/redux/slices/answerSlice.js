import { createSlice,createAsyncThunk} from "@reduxjs/toolkit";
import axios from "axios"


export const get_all_answer=createAsyncThunk("get_all_answer",
    async(info,{rejectWithValue})=>{
        try{
            const response=await axios.post("http://localhost:3000/answer/all",info,{withCredentials:true});
            
           return response.data;
        }
        catch(error){
             return rejectWithValue(error.response?.data?.message || error.message || "something went wrong");
        }
        
    }
)

export const answer_like=createAsyncThunk("answer_like",async(info,{rejectWithValue})=>{
    try {
        const response=await axios.post("http://localhost:3000/answer/like",{answer_id:info.answer_id},
            {withCredentials:true}
        )
      
         return {message:response.data.message,answer_id:info.answer_id,user_id:info.user_id}
        
    } catch (error) {
        return rejectWithValue(error.response?.data?.message || error.message || "something went wrong");
    }
})
export const answer_add=createAsyncThunk("answer_add",async(info,{rejectWithValue})=>{
    try {
        const response=await axios.post("http://localhost:3000/answer/add",info,
            {withCredentials:true}
        )
         return response.data;
        
    } catch (error) {
        return rejectWithValue(error.response?.data?.message || error.message || "something went wrong");
    }
})


const answreSlice=createSlice({
    name:"answreSlice",
    initialState:{
        is_answer_loding:false,
        allAnswersData:[],
        answer_error:"",
        answer_post_success:""

    },
   reducers:{
     resetData:(state)=>{
        state.answer_post_success="";
        state.answer_error=""
    }
   },
    extraReducers:(builder)=>{
        builder.addCase(get_all_answer.pending,(state)=>{
            state.is_answer_loding=true;
            state.answer_error="";
        })
        builder.addCase(get_all_answer.fulfilled,(state,action)=>{
            state.is_answer_loding=false;
            state.allAnswersData=action.payload.all;
            state.answer_error="";
        })
        builder.addCase(get_all_answer.rejected,(state,action)=>{
            state.is_answer_loding=false;
            state.answer_error=action.payload;
        })


         builder.addCase(answer_like.fulfilled,(state,action)=>{
            const {message,answer_id,user_id}=action.payload;
            const answer=state.allAnswersData.find((ans)=>ans._id===answer_id)
            if (answer) {
    if (message === "like") {
      answer.like.push(user_id);
    }
    if (message === "removed like") {
      answer.like = answer.like.filter((id) => id !== user_id);
    }
  }
        })



         builder.addCase(answer_add.pending,(state)=>{
            state.is_answer_loding=true;
            state.answer_error="";
        })
        builder.addCase(answer_add.fulfilled,(state,action)=>{
            state.is_answer_loding=false;
           state.answer_post_success=action.payload.message;
            state.answer_error="";
        })
        builder.addCase(answer_add.rejected,(state,action)=>{
            state.is_answer_loding=false;
            state.answer_error=action.payload;
        })

    }
})

export const {resetData}=answreSlice.actions
export default answreSlice.reducer

