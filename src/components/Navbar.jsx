import React from 'react'
import { NavLink } from 'react-router-dom'
import { scrollTo } from '../util/Tools';
function openMenu(){
  document.getElementById("menusection").classList.toggle("show");
  document.getElementById("menusection").classList.toggle("translate-x-[40vw]");
  document.getElementById("home").classList.toggle("opacity-30");
};
window.onclick = function (event) {
  if (!event.target.matches('#menu-btn') && !event.target.closest('#menusection')) {
    const dropdown = document.getElementById('menusection');
      if (dropdown.classList.contains('show')) {
        dropdown.classList.remove('show');
      }
      if(!dropdown.classList.contains('translate-x-[40vw]')){
        dropdown.classList.add('translate-x-[40vw]');
      }
      if(document.getElementById("home").classList.contains('opacity-30')){
        document.getElementById("home").classList.remove('opacity-30');
      }
      if
      (document.getElementById("navbar").classList.contains('opacity-30')){
        document.getElementById("navbar").classList.remove('opacity-30');
      }
    }
  };
const Navbar = () => {
  return (
      <div id='navbar' className='header '>
        <header >
          <NavLink to="/" className="flex items-center gap-5 bg-transparent shadow-none"> 
          <p className="w-10 h-10 rounded-lg items-center justify-center flex text-xl font-bold shadow-md text-green-hir bg-white">HI</p>
          <section className=" w-56 h-14  f-col font-bold ">
            <p className="text-green-hir text-2xl">Henry Illescas</p>
            <p className="text-white text-md">Fullstack Developer</p>
          </section>  
          </NavLink>
          <button id='menu-btn' className='fa-solid fa-bars text-2xl sm:invisible' onClick={openMenu} ></button>
        </header>
        
          <section id='menusection'  className=' h-[100vh] system-box bg-system w-[40vw] p-2 absolute right-0 top-0 translate-x-[40vw]   '>
            <h1 className='text-end'>Menu</h1>
            <ul id='menu-button-ul'>
              <li>
                <button className='w-full a-style'  onClick= {() => scrollTo('home')}> <p>Inicio</p><span className='fa-solid fa-home'></span> </button>
              </li>
              <li>
              <button className='w-full a-style' onClick= {() => scrollTo('aboutMe')}> <p>AboutMe</p><span className='fa-solid fa-home' ></span> </button>
              </li>
              <li>  
              <button className='w-full a-style' onClick= {() => scrollTo('projects')}> <p>Proyectos</p><span className='fa-solid fa-home' ></span> </button>
              </li>
            </ul>
          </section>
      </div>
  )
}

export default Navbar