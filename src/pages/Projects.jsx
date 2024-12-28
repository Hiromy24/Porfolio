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
    if(category === activeCategory){
      setActiveCategory('all')
    }else{
      setActiveCategory(category)
    }
  };


  return (
    <section id='projects' className="relative flex lg:flex-row flex-col ">
      <div className="flex-1  min-w-[90%] flex flex-col max-container gap-4">
        <h1 className=" text-4xl shadow-frontend no-text-cursor  self-center">Mis Proyectos</h1>

        <section className={`system-box self-end  mb-2 rounded flex flex-col mx-3 ${activeCategory !== 'all' ? 'filter-box-active' : ''}`}>
          <h1 className='  inline-flex relative bg-green-hir px-2 max-w-fit system-box-header top-[-0.8rem] left-2 max-h-fit'> filtros</h1>
          <ul  className="flex gap-3  p-3 font-bold items-center justify-center mt-[-1.4rem]
          // rounded-lg max-w-fit px-3 ">


            <li className={`btn p-1 ${activeCategory === "frontend" ? "filter-active" : ""}`}
              onClick={() => categoryFilter("frontend")}>Frontend</li>

            <li className={`btn p-1 ${activeCategory === "backend" ? "filter-active" : ""}`}
              onClick={() => categoryFilter("backend")}>Backend</li>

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
                className="system-box gridSectionTheme font-poppins"
              >
                <h1 className="system-box-header text-2xl relative inline-block top-[-1rem] bg-green-hir px-2"> {project.name} </h1>
                <section className='h-[280px] items-center justify-center flex flex-col'>
                  <img src= {project.src} alt={project.alt} className='rounded tooltip flex w-[480px] h-[270px] '/>
                  <span className='tooltip-text'>{project.alt}</span>
                </section>
                <p className='text-green-hir lg:min-h-14 md:min-h-24'>{project.description}</p>
                <section className='flex justify-between'>

                  <section className='flex gap-2 mt-2 text-4xl  '>
                    {project.toolsIcons.map((tool) => (
                      <div key={tool}>
                        {iconMapping[tool]}
                        <p className='text-sm text-center uppercase pt-1'>{tool}</p>
                      </div>
                    )
                  )}
                    
                  </section >
                  <section className='flex mt-2 self-center'>
                    <a href={project.github} target='_blank' className=' btn max-h-fit flex items-center justify-center gap-2 px-2'> Codigo <span className='fa-brands fa-github text-4xl'></span></a>

                  </section>
                </section>
              </section>
            ))}
        </section>
             
      </div>
    </section>
  )
}

export default Projects