import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <header className="header">
        <NavLink to="/" className="w-10 h-10 rounded-lg bg-black-500 items-center justify-center flex font-bold shadow-md">
            <p className="text-green-600">HI</p>
        </NavLink>
        <nav className="flex gap-10 font-medium text-2xl">
            <NavLink to="/frontend" className={({isActive}) => isActive ? 'text-green-600' : 'text-black-500'}>Frontend</NavLink>
            <NavLink to="/backend" className={({isActive}) => isActive ? 'text-green-600' : 'text-black-500'}>Backend</NavLink>
            <NavLink to="/game_development" className={({isActive}) => isActive ? 'text-green-600' : 'text-black-500'}>Game Development</NavLink>
        </nav>
    </header>
  )
}

export default Navbar