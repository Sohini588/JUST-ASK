import React from 'react'
import { NavLink } from 'react-router-dom'
import { FaSearch } from "react-icons/fa";


function UnAuthorizeNavBar() {
  return (
    <div className='navMainContainer'>
      
      <div className='navItems navPages'>
        <NavLink 
          to="/home/questions"
          className={({ isActive }) =>
            isActive ? "navLink activeNavLink" : "navLink"
          }
        >
          <FaSearch size={18} className="navIcon" /> Search
        </NavLink>
      </div>

      
      <div className="navItems navAuth">
        <NavLink 
          className="navLink navLogin"
          to="/user/login"
        >
          Login
        </NavLink>
        <NavLink 
          className="navLink navLogin"
          to="/user/signup"
        >
          Signup
        </NavLink>
      </div>
    </div>
  )
}

export default UnAuthorizeNavBar
