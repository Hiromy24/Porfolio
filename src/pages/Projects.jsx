import React, {useState} from 'react'
import projectData from '../data/projects.json'
import Project from '../components/Project'
const Projects = () => {


  const [activeCategory, setActiveCategory] = useState("all");

  const projects = projectData
  
  const categoryFilter = (category) => {
    if(category === activeCategory){
      setActiveCategory('all')
    }else{
      setActiveCategory(category)
    }
  };
  return (
    <section id='projects' className="flex lg:flex-row flex-col relative  ">
      <div className="f-col flex-1 max-container min-w-[90%]  gap-4">
        <h1 className=" text-4xl shadow-frontend no-text-cursor  self-center">Mis Proyectos</h1>

        <section className={`system-box f-col self-end  mb-2 rounded  mx-3 ${activeCategory !== 'all' ? 'filter-box-active' : ''}`}>
          <h1 className='system-box-header inline-flex relative bg-green-hir px-2 max-w-fit  top-[-0.8rem] left-2 max-h-fit'> filtros</h1>
          <ul className="flex gap-3 max-w-fit p-3 px-3 font-bold items-center justify-center mt-[-1.4rem] rounded-lg">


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
          ).map((project)=>(
            <Project project={project} key={project.id} />
          ))}
        </section>
             
      </div>
    </section>
  )
}

export default Projects