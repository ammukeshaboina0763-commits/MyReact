import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'

const Layout = () => {
  return (
    <div className='flex min-h-screen flex-col'>
      <Navbar />

      {/* Learn about what is flex-1 */}
      <div className='flex-1'> 
        <Outlet />
      </div>


      <Footer />
    </div>
  )
}

export default Layout