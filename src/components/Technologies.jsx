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
    <section className={`w-full  sm:w-auto system-box  self-end rounded-sm system-box-header before:content-["tecnologias"]  ] ${activeCategory !== 'all'?'filter-box-active':''}`}>
      <section className='flex my-2'>
        <input type='text' className='ml-2  border-none bg-transparent system-font outline-hidden' placeholder='Buscar' onInput={handleSearch} value={searchQuery}></input>
        <button className=' fa-solid fa-chevron-up' onClick={() => toggleVisibility('tecnIcons')}></button>
        <section id='tecnIcons' className={`system-box  absolute grid grid-rows-2 grid-flow-col gap-x-4 px-2 pt-1  bg-green-hir z-50 -translate-y-2 -translate-x-2 -top-10 space-x-2 ${isVisible('tecnIcons') ? '' : 'hidden'}`}>

        {uniqueTechnologies.map((tech) => (
          <button
          key={tech}
          className={`btn text-lg flex flex-col items-center min-w-10 ${selectedTechnologies.includes(tech) ? 'filter-active' : ''}`}
          onClick={() => toggleTechnology(tech)}
          >
            <span className='text-2xl'>{iconMapping[tech]} </span>
            <p> {tech} </p>
          </button>
        ))}
        </section>  
        <ul className=" gap-3 hidden sm:flex max-w-fit  px-3 font-bold items-center justify-center rounded-lg">
            <li className={`btn p-1 ${activeCategory === "frontend" ? "filter-active" : ""}`}
                onClick={() => setActiveCategory((prev) => (prev === "frontend" ? "all" : "frontend"))}>Frontend</li>
            <li className={`btn p-1 ${activeCategory === "backend" ? "filter-active" : ""}`}
                onClick={() => setActiveCategory((prev) => (prev === "backend" ? "all" : "backend"))}>Backend</li>
        </ul>
      </section>
  </section>
  )
}

export default Technologies 