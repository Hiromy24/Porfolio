import { fromJSON } from 'postcss';
import React, {useState} from 'react'
import { FaJava, FaAws, FaDatabase, FaCss3, FaJs, FaHtml5 } from 'react-icons/fa';
import projectData from '../data/projects.json'
const Projects = () => {


  const [activeCategory, setActiveCategory] = useState("all");
  const iconMapping = {
    java: <FaJava />,
    aws: <FaAws />,
    sql: <FaDatabase />,
    html: <FaHtml5 />,
    css: <FaCss3 />,
    js: <FaJs/>,
  };
  const projects = projectData
  
  const categoryFilter = (category) => {
    setActiveCategory(category)
  };



  return (
    <section id='projects' className="relative flex lg:flex-row flex-col ">
      <div className="flex-1  min-w-[90%] flex flex-col max-container">
        <h1 className="head-text shadow-frontend no-text-cursor pb-2 self-center">Mis Proyectos</h1>
        <section className="self-end pb-2">
          <ul className="flex gap-3 h-14 bg-white text-black-500 font-bold items-center justify-center 
          rounded-lg max-w-fit px-3 border-solid border-4 border-green-800 ">
            <li className={activeCategory === "all" ? "active":" "} 
              onClick={() => categoryFilter("all")}>Todos mis Proyectos</li>

            <li className={activeCategory === "frontend" ? "active":" "} 
              onClick={() => categoryFilter("frontend")}>Frontend</li>

            <li className={activeCategory === "backend" ? "active":" "} 
              onClick={() => categoryFilter("backend")}>Backend</li>

            <li className={activeCategory === "gameDevelopment" ? "active":" "} 
              onClick={() => categoryFilter("gameDevelopment")}>Game Development</li>
          </ul>
        </section>
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 p-1 gap-y-2 ">
          {projects.filter(
            (project) =>
              activeCategory === "all" || project.categories.includes(activeCategory)
          )
            .map((project)=>(
              <section
                key={project.id}
                className="gridSectionTheme font-poppins"
              >
                <h1 className="text-2xl relative inline-block top-[-1rem] bg-green-hir px-2"> {project.name} </h1>
                <section className='h-[280px] items-center justify-center flex flex-col'>
                <img src= {project.src} alt={project.alt} className='rounded tooltip flex  '/>
                <span className='tooltip-text'>{project.alt}</span>
                </section>
                <p className='text-green-hir lg:min-h-14 md:min-h-24'>{project.description}</p>
                <section className='flex gap-2 mt-2 text-4xl  '>
                {project.toolsIcons.map((tool) => (
                  <span key={tool} >
                    {iconMapping[tool]}
                    <p className='text-sm text-center uppercase pt-1'>{tool}</p>
                  </span>
                ))}
                </section>
              </section>
            ))}
        </section>
             
      </div>
    </section>
  )
}

export default Projects