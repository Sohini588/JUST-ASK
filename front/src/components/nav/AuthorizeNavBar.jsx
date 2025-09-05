import React from 'react'
import { NavLink } from 'react-router-dom'
import { FaRegLightbulb, FaUser } from "react-icons/fa";
import "./AuthorizeNavBar.css"

import { useDispatch,useSelector } from 'react-redux'
import { logout } from '../../redux/slices/userAuthSlice'

function AuthorizeNavBar() {
    const {userInfo}=useSelector(state=>state.userAuth)
    const dispatch=useDispatch()
    const handleLogOut=async ()=>{
       dispatch(logout({}))
    }

    return (
        <div className='navMainContainer'>
            
            <div className='navItems navPages'>
                <NavLink 
                    to="/home/profile"
                    className={({ isActive }) =>
                        isActive ? "navLink activeNavLink" : "navLink"
                    }
                >
                   <FaUser size={18} className="navIcon" />
                   <span className="navText">{userInfo?.username}</span>
                </NavLink>

                <NavLink 
                    to="/home/questions"
                    className={({ isActive }) =>
                        isActive ? "navLink activeNavLink" : "navLink"
                    }
                >
                   <span className="navText">Home</span>
                </NavLink>

                <NavLink 
                    to="/home/add_question"
                    className={({ isActive }) =>
                        isActive ? "navLink activeNavLink" : "navLink"
                    }
                >
                  <FaRegLightbulb className="navIcon" />
                  <span className="navText">Add Query</span>
                </NavLink>
            </div>

            <div className="navItems navAuth">
                <button 
                    className="navLink navLogOut"
                    onClick={handleLogOut}
                >
                    Log Out
                </button>
            </div>
        </div>
    )
}

export default AuthorizeNavBar
