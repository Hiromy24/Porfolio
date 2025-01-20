import React from 'react'

const dock = () => {
  const scrollTo = (id) => {
    const offset = 50;
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const element = document.getElementById(id);
      if (element) {
        const elementPosition = element.offsetTop - offset; // Ajuste del offset
        window.scrollTo({ top: elementPosition, behavior: 'smooth' });
      }
    }
  };
/** 
 * 
const openSettings = () => {
  const settings = document.getElementById('settings');
  if (settings.style.display === 'block') {
    settings.style.display = 'none';
  }else{ 
    settings.style.display = 'block';
}
*/
  return (
    <nav className="system-box bg-green-hir fixed flex flex-col lg:-translate-x-4  2xl:flex-row p-2 justify-between justify-items-center
     bottom-4 w-fit gap-3 right-0 transform -translate-x-8  hover:translate-y-[-0.5rem] transition-transform before:content-['dock'] before:left-1 test py-3">

        <button onClick={() => scrollTo('top')}      className="dock-btn fas fa-home"> </button>
        <button onClick={() => scrollTo('aboutMe')}  className="dock-btn fas fa-address-card"> </button>
        <button onClick={() => scrollTo('projects')} className="dock-btn fas fa-folder"> </button>
        {/** 
        <button onClick={() => openSettings() }      className="dock-btn fas fa-gear"> </button>
         * 
         
        <section id='settings' className="system-box hidden absolute right-0 top-[-15.5rem] h-60 w-[100%] p-2  before:content-['settings'] test ">

        </section>
        */}
    </nav>
  )
}

export default dock