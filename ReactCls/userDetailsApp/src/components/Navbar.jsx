import React from 'react'
import { NavLink } from 'react-router-dom'

const navClasses = ({ isActive }) => {
    if(isActive){
        return 'border-b-2 border-orange-600 pb-1 font-semibold text-orange-600'
    } else {
        return 'pb-1 font-semibold text-gray-600 hover:text-gray-900'
    }
}

const Navbar = () => {
  return (
    <nav className='border-b border-gray-200 bg-white'>
        <div className='mx-auto flex max-w-3xl gap-6 px-6 py-4'>
            <NavLink to='/' className={navClasses}>Home</NavLink>
            <NavLink to='/about' className={navClasses}>About</NavLink>
        </div>
    </nav>
  )
}

export default Navbar