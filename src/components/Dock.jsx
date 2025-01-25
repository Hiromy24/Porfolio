import React from 'react'
import { scrollTo } from '../util/Tools'
const dock = () => {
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
    <nav className="system-box bg-system hidden fixed sm:f-col lg:-translate-x-4  2xl:flex-row px-2 justify-between justify-items-center
     bottom-4 w-fit gap-3 right-0 transform  hover:translate-y-[-0.5rem] transition-transform py-3 ">
        <h1 className='system-box-header -translate-y-6'>Dock</h1>
        <section className='flex gap-2'>
          <button onClick={() => scrollTo('top')}      className="dock-btn fas fa-home"> </button>
          <button onClick={() => scrollTo('aboutMe')}  className="dock-btn fas fa-address-card"> </button>
          <button onClick={() => scrollTo('projects')} className="dock-btn fas fa-folder"> </button>
        </section>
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