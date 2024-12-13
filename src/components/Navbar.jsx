import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <header className="header min-w-[60%]  border-solid border-b-[0.5dvh]  border-green-700 ">
      <NavLink to="/" className="flex items-center gap-5 "> 
      <p className="w-10 h-10 rounded-lg items-center justify-center flex text-xl font-bold shadow-md text-green-hir bg-white">HI</p>
      <section className=" w-56 h-14  flex flex-col font-bold ">
        <p className="text-green-hir text-2xl">Henry Illescas</p>
        <p className="text-white text-md">Fullstack Developer</p>
      </section>
      </NavLink>
      <nav className="flex justify-center gap-14 font-medium text-xl navbar-hover-animation">
        <NavLink to="/" className={({ isActive }) => isActive ? 'text-green-hir' : 'text-white '}>Inicio</NavLink>
        <NavLink to="/aboutMe" className={({ isActive }) => isActive ? 'text-green-hir' : 'text-white '}>Sobre Mi</NavLink>
        <NavLink to="/Projects" className={({ isActive }) =>  isActive ? 'text-green-hir' : 'text-white '}>Proyectos</NavLink>
        <NavLink to="/game_development" className={({ isActive }) => isActive ? 'text-green-hir' : 'text-white '}>Game Development</NavLink>
      </nav>
      <section>
        
      </section>
    </header>
  )
}

export default Navbar