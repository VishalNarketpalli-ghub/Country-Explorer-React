import { Outlet } from "react-router"
import Header from "./Header"
import Footer from "./Footer"
import { useState, useEffect } from "react"

function RootLayout() {
    
  return (
    <div>
        <Header/>
        <Outlet/>
        <Footer/>
    </div>
  )
}

export default RootLayout