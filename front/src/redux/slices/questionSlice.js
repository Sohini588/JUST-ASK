import { createSlice,createAsyncThunk} from "@reduxjs/toolkit";
import axios from "axios"


// # user auth er jono sob functions


export const get_all_question=createAsyncThunk("get_all_question",
    async(info,{rejectWithValue})=>{
        try{

            const response=await axios.post("http://localhost:3000/question/all",info,{withCredentials:true});
         
            return response.data;
        }
        catch(error){
         
             return rejectWithValue(error.response?.data?.message || error.message || "something went wrong");
        }
        
    }
)

export const serach_question=createAsyncThunk("serach_question",
    async(searchInfo,{rejectWithValue})=>{
        
        try{

            const response=await axios.post("http://localhost:3000/question/search",searchInfo,{withCredentials:true});
            return response.data;
        }
        catch(error){
             return rejectWithValue(error.response?.data?.message || error.message || "something went wrong");
        }
        
    }
)
export const question_like=createAsyncThunk("question_like",
    async(likeInfo,{rejectWithValue})=>{
        try{
            const response=await axios.post("http://localhost:3000/question/like",likeInfo,{withCredentials:true});
            return response.data;
        }
        catch(error){
             return rejectWithValue(error.response?.data?.message || error.message || "something went wrong");
        }
        
    }
)

export const add_question=createAsyncThunk("add_question",
    async(addData,{rejectWithValue})=>{

        try{
            
            const response=await axios.post("http://localhost:3000/question/add",addData,{withCredentials:true});
            return response.data;
        }catch(error){
             return rejectWithValue(error.response?.data?.message || error.message || "something went wrong");
        }
})


const Question=createSlice({
    name:"Question",
    initialState:{
        is_question_loding:false,
        allQuestionsData:[],
        question_error:"",
        isMoreData:true,
        question_post_success:""

    },
   reducers:{
    reloadAll:(state)=>{
        state.allQuestionsData=[];
        state.isMoreData=true;
        state.question_post_success=""
    }
   },
    extraReducers:(builder)=>{
        builder.addCase(get_all_question.pending,(state)=>{
            state.is_question_loding=true;
            state.question_error="";
        })
        builder.addCase(get_all_question.fulfilled,(state,action)=>{
            state.is_question_loding=false;
            state.allQuestionsData=[...state.allQuestionsData,...action.payload.newData]
            if(action.payload.newData.length==0){
                state.isMoreData=false;
            }
            else{
                state.isMoreData=true;
            }
            state.question_error="";
        })
        builder.addCase(get_all_question.rejected,(state,action)=>{
            state.is_question_loding=false;
            state.question_error=action.payload;
        })


         builder.addCase(serach_question.pending,(state)=>{
            state.is_question_loding=true;
            state.question_error="";
        })
         builder.addCase(serach_question.fulfilled,(state,action)=>{
            state.is_question_loding=false;
            state.allQuestionsData=action.payload.result;
            state.isMoreData=false;
            state.question_error="";
        })
         builder.addCase(serach_question.rejected,(state,action)=>{
            state.is_question_loding=false;
            state.question_error=action.payload;
        })
      
        builder.addCase(add_question.pending,(state)=>{
            state.is_question_loding=true;
            state.question_post_success="";
            state.question_error="";
        })
         builder.addCase(add_question.fulfilled,(state)=>{
            state.is_question_loding=false;
            state.question_post_success="your question will be added";
            state.question_error="";
        })
         builder.addCase(add_question.rejected,(state,action)=>{
            state.is_question_loding=false;
             state.question_post_success="";
            state.question_error=action.payload;
        })

    }
})

export const {reloadAll} = Question.actions;
export default Question.reducer

