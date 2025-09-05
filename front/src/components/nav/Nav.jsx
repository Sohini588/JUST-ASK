import React from "react"
import {useSelector} from "react-redux"
import AuthorizeNavBar from "./AuthorizeNavBar"
import UnAuthorizeNavBar from "./UnAuthorizeNavBar"
import "./NavStyle.css"
function Nav() {
const {is_user_login} =useSelector((state)=>state.userAuth)
 if(is_user_login){
  return <AuthorizeNavBar/>
 }
 else{
  return <UnAuthorizeNavBar/> 
 }
}

export default Nav
