import React from 'react'
import Nav from '../components/nav/Nav'
import { Outlet } from 'react-router-dom'
import "./css/home.css"
function Home() {
  return (
    <div style={{backgroundColor:"#0f172a"}}>
      <Nav/>
      <div className="mainContent">
        <Outlet />
      </div>

      <div className="app-footer">
  Just ask anything you want to know !!!
</div>

    </div>
  )
}

export default Home
