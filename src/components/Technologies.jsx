import React from 'react'
import useToggleVisibility from '../util/useToggleVisibility';
import { FaJava, FaAws, FaDatabase, FaCss3, FaJs, FaHtml5 } from 'react-icons/fa';

const iconMapping = {
  java: <FaJava />,
  aws: <FaAws />,
  sql: <FaDatabase />,
  mysql: <FaDatabase/>,
  html: <FaHtml5 />,
  css: <FaCss3 />,
  js: <FaJs/>,
};

const Technologies = ({ 
    activeCategory,
    setActiveCategory,
    searchQuery,
    setSearchQuery,
    selectedTechnologies,
    setSelectedTechnologies,
    uniqueTechnologies,
 }) => {
    const { toggleVisibility, isVisible } = useToggleVisibility();

    const toggleTechnology = (tech) => {
      setSelectedTechnologies((prev) =>
        prev.includes(tech) ? prev.filter((t) => t !== tech) : [...prev, tech]
      );
    };
    const handleSearch = (e) => {
        setSearchQuery(e.target.value.toLowerCase());
      };

  return (
    <section className={`w-full sm:w-auto system-box  self-end  rounded-sm bg-system    ${activeCategory !== 'all'?'filter-box-active':''}`}>
      <h1 className='system-box-header'>proyectos</h1>
      <section className='flex my-2 justify-between mx-2 gap-2'>

        <input 
        type='text' 
        className='outline-hidden' 
        placeholder='Buscar' 
        onInput={handleSearch} 
        value={searchQuery}></input>

        <button 
        className={`fa-solid fa-chevron-up a-style rounded text-right p-2  `} 
        onClick={() => toggleVisibility('tecnIcons')}></button>

        <section id='tecnIcons' className={`system-box bg-system  absolute grid grid-rows-2 grid-flow-col gap-x-4 gap-y-2 p-2    bg-green-hir z-50 -top-33 right-0 space-x-2 ${isVisible('tecnIcons') ? '' : 'hidden'}`}>
        {uniqueTechnologies.map((tech) => (
          <button
          key={tech}
          className={`rounded opacity-35 text-lg f-col items-center min-w-10 ${selectedTechnologies.includes(tech) ? ' opacity-100  ' : ''}`}
          onClick={() => toggleTechnology(tech)}
          >
            <span className='text-xl'>{iconMapping[tech]} </span>
            <p> {tech} </p>
          </button>
        ))}
        </section>  

        <ul className=" gap-2 hidden sm:flex justify-between  font-bold">
            <li className={`rounded p-1 a-style   ${activeCategory === "frontend" ? "opacity-65" : ""}`}
                onClick={() => setActiveCategory((prev) => (prev === "frontend" ? "all" : "frontend"))}>Frontend</li>
            <li className={`rounded p-1 a-style  ${activeCategory === "backend" ? "opacity-65" : ""}`}
                onClick={() => setActiveCategory((prev) => (prev === "backend" ? "all" : "backend"))}>Backend</li>
        </ul>
      </section>
  </section>
  )
}

export default Technologies 