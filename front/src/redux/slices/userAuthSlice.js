import { createSlice,createAsyncThunk} from "@reduxjs/toolkit";
import axios from "axios"

// # user auth er jono sob functions

export const signupOtp=createAsyncThunk("signupOtp",async(SignUpInfo,{rejectWithValue})=>{
try{
           const response= await axios.post("http://localhost:3000/user/signup",SignUpInfo,{withCredentials:true});
          
           return response.data;
        }catch(error){
           
            return rejectWithValue(error.response?.data?.message || error.message|| "something went wrong")
        }
})

export const signupOtpVerification=createAsyncThunk("signupOtpVerification",
    async(verifyInfo,{rejectWithValue})=>{
        try {
             const response=await axios.post("http://localhost:3000/user/signup/verify",verifyInfo,{withCredentials:true});
             return response.data;
        } catch (error) {
             return rejectWithValue(error.response?.data?.message || error.message || "something went wrong")
        }
       
})
export const login=createAsyncThunk("login",
    async(loginInfo,{rejectWithValue})=>{
        try {
             const response=await axios.post("http://localhost:3000/user/login",loginInfo,{withCredentials:true});
             return response.data;
        } catch (error) {
             return rejectWithValue(error.response?.data?.message || error.message || "something went wrong")
        }
       
})


export const isLogin=createAsyncThunk("isLogin",async(_, {rejectWithValue})=>{
    try {
        const response=await axios.get("http://localhost:3000/user/is_login",{withCredentials:true});
        return response.data;
    } catch (error) {
        return rejectWithValue(error.response?.data?.message || error.message || "something went wrong")
    }
})

export const logout=createAsyncThunk("logout",
    async(_, {rejectWithValue})=>{
        try {
            await axios.post("http://localhost:3000/user/logout", {}, {withCredentials:true});
            return true;
        } catch (error) {
            return rejectWithValue(error.response?.data?.message || error.message || "Logout failed");
        }
    }
)

export const resendOtp=createAsyncThunk("resendOtp",async(resendOtpInfo,{rejectWithValue})=>{
try{
           const response= await axios.post("http://localhost:3000/user/resend_otp",resendOtpInfo,{withCredentials:true});
           return response.data;
        }catch(error){
            return rejectWithValue(error.response?.data?.message || error.message|| "something went wrong")
        }
})


const userAuthSlice=createSlice({
    name:"userAuth",
    initialState:{
        is_user_login:false,
        is_user_auth_loding:false,
        user_auth_error:"",
        userInfo:{},
        otpVerifingEmail:""
    },
   
    extraReducers:(builder)=>{
       builder.addCase(signupOtp.pending,(state)=>{
        state.is_user_auth_loding=true;
        state.user_auth_error="";
       })
       builder.addCase(signupOtp.fulfilled,(state,action)=>{
        state.is_user_auth_loding=false;
        state.otpVerifingEmail=action.payload.email;
        state.user_auth_error="";
       })
       builder.addCase(signupOtp.rejected,(state,action)=>{
        state.is_user_auth_loding=false;
        state.user_auth_error=action.payload;
       })


       builder.addCase(signupOtpVerification.pending,(state)=>{
        state.is_user_auth_loding=true;
        state.user_auth_error="";
       })
       builder.addCase(signupOtpVerification.fulfilled,(state,action)=>{
        state.is_user_auth_loding=false;
        state.otpVerifingEmail='';
        state.userInfo=action.payload.userInfo;
        state.is_user_login=true;
        state.user_auth_error="";
       })
       builder.addCase(signupOtpVerification.rejected,(state,action)=>{
        state.is_user_auth_loding=false;
        state.user_auth_error=action.payload;
       })

       

       builder.addCase(login.pending,(state)=>{
        state.is_user_auth_loding=true;
        state.user_auth_error="";
       })
       builder.addCase(login.fulfilled,(state,action)=>{
        state.is_user_auth_loding=false;
        state.userInfo=action.payload.userInfo;
        state.is_user_login=true;
        state.user_auth_error="";
       })
       builder.addCase(login.rejected,(state,action)=>{
        state.is_user_auth_loding=false;
        state.user_auth_error=action.payload;
       })

        builder.addCase(isLogin.pending,(state)=>{
        state.is_user_auth_loding=true;
        
       })
       builder.addCase(isLogin.fulfilled,(state,action)=>{
        state.is_user_auth_loding=false;
        state.userInfo=action.payload.userInfo;
        state.is_user_login=true;
       
       })
       builder.addCase(isLogin.rejected,(state)=>{
        state.is_user_auth_loding=false;
       
       })

       builder.addCase(logout.pending,(state)=>{
        state.is_user_auth_loding=true;
        state.user_auth_error="";
       })
       builder.addCase(logout.fulfilled,(state)=>{
        state.is_user_auth_loding=false;
        state.userInfo={};
        state.is_user_login=false;
        state.user_auth_error="";
       })
       builder.addCase(logout.rejected,(state,action)=>{
        state.is_user_auth_loding=false;
        state.user_auth_error=action.payload;
       })


       builder.addCase(resendOtp.pending,(state)=>{
        state.user_auth_error="";
       })
       builder.addCase(resendOtp.fulfilled,(state,action)=>{
        state.otpVerifingEmail=action.payload.email;
        state.user_auth_error="";
       })
       builder.addCase(resendOtp.rejected,(state,action)=>{
        state.is_user_auth_loding=false;
        state.user_auth_error=action.payload;
       })
    }
})
export default userAuthSlice.reducer