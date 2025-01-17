import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className=" min-w-[100%] border-solid border-b-[0.5dvh]  border-green-700 bg-green-hir  ">
      <header className='wrapper'>

      <NavLink to="/" className="flex items-center gap-5 "> 
      <p className="w-10 h-10 rounded-lg items-center justify-center flex text-xl font-bold shadow-md text-green-hir bg-white">HI</p>
      <section className=" w-56 h-14  flex flex-col font-bold ">
        <p className="text-green-hir text-2xl">Henry Illescas</p>
        <p className="text-white text-md">Fullstack Developer</p>
      </section>
      </NavLink>
      </header>
    </div>
  )
}

export default Navbar