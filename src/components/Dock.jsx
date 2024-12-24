import React from 'react'

const dock = () => {
  const scrollTo = (id) => {
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const openSettings = () => {
    const settings = document.getElementById('settings');
    settings.style.display = 'block';
  }
  return (
    <nav className="flex flex-col md:flex-row system-box bg-green-hir p-2 justify-between justify-items-center text-white 
    fixed bottom-4 w-fit gap-3   right-0 transform -translate-x-8  hover:translate-y-[-0.5rem] transition-transform">
        <button onClick={() => scrollTo('top')} className="hover:bg-gray-900 bg-gray-700 w-12 h-12 rounded-sm fas fa-home hover:text-gray-200"> </button>
        <button onClick={() => scrollTo('aboutMe')} className="hover:bg-gray-900 bg-gray-700 w-12 h-12 rounded-sm fas fa-address-card hover:text-gray-200  "> </button>
        <button onClick={() => scrollTo('projects')} className="hover:bg-gray-900 bg-gray-700 w-12 h-12 rounded-sm fas fa-folder hover:text-gray-200"> </button>
        <button onClick={() => openSettings() } className="hover:bg-gray-900 bg-gray-700 w-12 h-12 rounded-sm fas fa-gear"> </button>
        

    </nav>
  )
}

export default dock