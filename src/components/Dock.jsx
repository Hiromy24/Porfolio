import React from 'react'

const dock = () => {
  const scrollTo = (id) => {
    document.getElementById(id).scrollIntoView({behavior: 'smooth'});
    if(section){
      section.scrollIntoView({behavior: 'smooth'});
    }
  };

  const openSettings = () => {
    const settings = document.getElementById('settings');
    settings.style.display = 'block';
  }
  return (
    <nav className="flex bg-gray-800 p-2 justify-evenly justify-items-center text-white 
    fixed bottom-4 sm:w-[40%] md:w-[30%] lg:w-[20%]   left-1/2 transform -translate-x-1/2 rounded-full hover:translate-y-[-0.5rem] transition-transform">
        <button onClick={() => scrollTo('home')} className="hover:bg-gray-900 bg-gray-700 w-12 h-12 rounded-full fas fa-home hover:text-gray-200"> </button>
        <button onClick={() => scrollTo('aboutMe')} className="hover:bg-gray-900 bg-gray-700 w-12 h-12 rounded-full fas fa-address-card hover:text-gray-200  "> </button>
        <button onClick={() => scrollTo('projects')} className="hover:bg-gray-900 bg-gray-700 w-12 h-12 rounded-full fas fa-folder hover:text-gray-200"> </button>
        <button onClick={() => openSettings() } className="hover:bg-gray-900 bg-gray-700 w-12 h-12 rounded-full fas fa-gear"> </button>
        

    </nav>
  )
}

export default dock