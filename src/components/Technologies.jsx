import React from 'react'
import useToggleVisibility from './useToggleVisibility';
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

    const handleSearch = (e) => {
        setSearchQuery(e.target.value.toLowerCase());
      };
      const categoryFilter = (category) => {
        if (category === activeCategory) {
          setActiveCategory('all');
        } else {
          setActiveCategory(category);
        }
      };
      function openMenu(id){
        document.getElementById(id).classList.toggle("show");
      }
      const toggleTechnology = (tech) => {
        setSelectedTechnologies((prev) =>
          prev.includes(tech) ? prev.filter((t) => t !== tech) : [...prev, tech]
        );
      };
  return (
    <section className={`system-box flex self-end rounded  p-2 system-box-header after:content-["tecnologicas"]  after:translate-y-[-20px] ${activeCategory !== 'all'?'filter-box-active':''}`}>
        <input type='text' className='  border-none bg-transparent system-font outline-none' placeholder='Buscar' onInput={handleSearch} value={searchQuery}></input>

        <button className=' fa-solid fa-chevron-up' onClick={() => toggleVisibility('tecnIcons')}></button>
        <section id='tecnIcons' className={`absolute system-box w-80 py-10 bg-green-hir z-50 -translate-y-2 -translate-x-2 -top-10 space-x-2 ${isVisible('tecnIcons') ? '' : 'hidden'}`}>
        {uniqueTechnologies.map((tech) => (
          <button
            key={tech}
            className={`btn text-center ${selectedTechnologies.includes(tech) ? 'filter-active' : ''}`}
            onClick={() => toggleTechnology(tech)}
            >
            {iconMapping[tech]}
            {tech}
          </button>
        ))}
        </section>  
        <ul className="flex gap-3 max-w-fit  px-3 font-bold items-center justify-center rounded-lg">
            <li className={`btn p-1 ${activeCategory === "frontend" ? "filter-active" : ""}`}
                onClick={() => categoryFilter("frontend")}>Frontend</li>
            <li className={`btn p-1 ${activeCategory === "backend" ? "filter-active" : ""}`}
                onClick={() => categoryFilter("backend")}>Backend</li>
        </ul>
  </section>
  )
}

export default Technologies 