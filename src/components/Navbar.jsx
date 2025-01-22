import React from 'react'
import { NavLink } from 'react-router-dom'
import { scrollTo } from '../util/Tools';
function openMenu(){
  document.getElementById("menusection").classList.toggle("show");
};
window.onclick = function (event) {
  if (!event.target.matches('#menu-btn') && !event.target.closest('#menusection')) {
    const dropdown = document.getElementById('menusection');
      if (dropdown.classList.contains('show')) {
        dropdown.classList.remove('show');
      }
    }
  };
const Navbar = () => {
  return (
      <div className='header '>
        <header >
          <NavLink to="/" className="flex items-center gap-5 bg-transparent shadow-none"> 
          <p className="w-10 h-10 rounded-lg items-center justify-center flex text-xl font-bold shadow-md text-green-hir bg-white">HI</p>
          <section className=" w-56 h-14  flex flex-col font-bold ">
            <p className="text-green-hir text-2xl">Henry Illescas</p>
            <p className="text-white text-md">Fullstack Developer</p>
          </section>  
          </NavLink>
          <button id='menu-btn' className='fa-solid fa-bars text-2xl block sm:hidden' onClick={openMenu}></button>
        </header>
        
        <div id='menu'>
          <section id='menusection'  className='system-box w-52 p-2 absolute right-14 space-y-2'>
            <h1 className='text-end'>Menu</h1>
            <ul id='menu-button-ul'>
              <li>
                <button className='w-full'  onClick= {() => scrollTo('home')}> <p>Inicio</p><span className='fa-solid fa-home'></span> </button>
              </li>
              <li>
              <button className='w-full' onClick= {() => scrollTo('aboutMe')}> <p>AboutMe</p><span className='fa-solid fa-home' ></span> </button>
              </li>
              <li>  
              <button className='w-full' onClick= {() => scrollTo('projects')}> <p>Proyectos</p><span className='fa-solid fa-home' ></span> </button>
              </li>
            </ul>
          </section>
        </div>
      </div>
  )
}

export default Navbar