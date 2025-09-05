import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {createBrowserRouter,Navigate,RouterProvider} from "react-router-dom"
import Home from './home/Home.jsx'
import AllQuestions from './home/AllQuestions.jsx'
import AddQuestion from './home/AddQuestion.jsx'
import AllAnswer from './home/AllAnswer.jsx'
import User from './user/User.jsx'
import Login from './user/Login.jsx'
import Signup from './user/Signup.jsx'
import OtpVerification from './user/OtpVerification.jsx'
import AddAnswer from './home/AddAnswer.jsx'
import store from "../src/redux/store.js"
import { Provider } from 'react-redux'
import ProfileHome from './profile/ProfileHome.jsx'
const routs=createBrowserRouter([
  {
    path:"/",
    element:<App/>,
    children:[
     {
      path:"",
      element:<Navigate to="home"/>
     },
     
     {
      path:"home",
      element:<Home/>,
      children:[
        {
          path:"",
          element:<Navigate to="questions"/>
        },
        {
          path:"questions",
          element:<AllQuestions/> //search ekenaie hobe
        },
        {
          path:"add_question",
          element:<AddQuestion/>
        },
        {
          path:"answer/:question_id/:question",
          element:<AllAnswer/>
        },
        {
          path:"add_answer/:question_id/:question",
          element:<AddAnswer/>
        },
        {
      path:"profile",
      element:<ProfileHome/>
     },
      ]
     },
     {
      path:"user",
     element:<User/>,
      children:[
        {
          path:"",
          element:<Navigate to="login"/>
        },
        {
          path:"login",
          element:<Login/>
        },
        {
          path:"signup",
          element:<Signup/>
        },
        {
          path:"signup_verification",
          element:<OtpVerification/>
        }

      ]
     }
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <RouterProvider router={routs}/>
    
  </Provider>
)

