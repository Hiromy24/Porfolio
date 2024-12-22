import { fromJSON } from 'postcss';
import React, {useState} from 'react'


const Projects = () => {


  const [activeCategory, setActiveCategory] = useState("all");

  const projects = [
    {id:1, src:"src/assets/img/cineMagic.png", alt:"CineMagic" , name:"RutaSinBaches", description:"Aplicación para la gestión y reporte de problemas urbanos con respuesta ágil.", categories:["frontend", "backend"]},

    {id:2, name:"CineMagic", description:"waos", categories:["frontend", "backend"]},

    {id:3, name:"RutaSinBaches", description:"waos", categories:["frontend", "backend"]},

    {id:4, name:"RutaSinBaches", description:"waos", categories:["frontend", "backend"]},

    {id:5, name:"RutaSinBaches", description:"waos", categories:["frontend", "backend"]}


  ];
  
  const categoryFilter = (category) => {
    setActiveCategory(category)
  };



  return (
    <section id='projects' className="relative flex lg:flex-row flex-col ">
      <div className="flex-1  min-w-[90%] flex flex-col max-container">
        <h1 className="head-text shadow-frontend no-text-cursor pb-2 self-center">Mis Proyectos</h1>
        <section className="self-end">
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
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 p-1">
          {projects.filter(
            (project) =>
              activeCategory === "all" || project.categories.includes(activeCategory)
          )
            .map((project)=>(
              <section
                key={project.id}
                className="bg-green-hir m-1 rounded  border-2 border-white p-4 "
              >
                <img src= {project.src} alt={project.alt} className='rounded'/>
                <h1 className="text-2xl">
                  {project.name}
                </h1>
                <p className='text-green-hir'>{project.description}</p>
              </section>
            ))}
        </section>
             
      </div>
    </section>
  )
}

export default Projects