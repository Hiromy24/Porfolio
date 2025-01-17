import React, {useState} from 'react'
import projectData from '../data/projects.json'
import Project from '../components/Project'
const Projects = () => {


  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const projects = projectData

  const filteredProjects = projects.filter((project) => {
    
    const matchesCategory =
      activeCategory === "all" || project.categories.includes(activeCategory);

    const matchesSearch =
      project.name.toLowerCase().includes(searchQuery) || // Filtra por título
      project.toolsIcons.some((tech) =>
        tech.toLowerCase().includes(searchQuery)
      ); // Filtra por tecnologías
    return matchesCategory && matchesSearch;
  });
  const TecnFilter = (e) => {
    setSearchQuery(e.target.value.toLowerCase()); // Actualiza el estado con el texto del input
  };
  const categoryFilter = (category) => {
    if(category === activeCategory){
      setActiveCategory('all')
    }else{
      setActiveCategory(category)
    }
  };
  return (
    <section id='projects' className="f-col lg:flex-row relative mt-8">
      <div className="f-col flex-1 ">
        <h1 className=" text-4xl shadow-frontend no-text-cursor self-center">Mis Proyectos</h1>
        <section className={`system-box f-col self-end mb-2 rounded mx-3 mt-8 ${activeCategory !== 'all'?'filter-box-active':''}`}>
          <h1 className='system-box-header inline-flex relative bg-green-hir px-2 max-w-fit top-[-0.8rem] left-2 max-h-fit'>tecnologias</h1>
          <section className='flex items-center mt-[-0.8rem] px-2 pb-2'>

          <input type='text' className='  border-none bg-transparent system-font outline-none' placeholder='Buscar' onInput={TecnFilter}></input>
          <button className=' fa-solid fa-chevron-up  p-2'></button>  

          <ul className="flex gap-3 max-w-fit  px-3 font-bold items-center justify-center rounded-lg">
            <li className={`btn p-1 ${activeCategory === "frontend" ? "filter-active" : ""}`}
              onClick={() => categoryFilter("frontend")}>Frontend</li>
            <li className={`btn p-1 ${activeCategory === "backend" ? "filter-active" : ""}`}
              onClick={() => categoryFilter("backend")}>Backend</li>
          </ul>

          </section>
        </section>
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3  gap-2 mt-8">
        {filteredProjects.map((project) => (
            <Project project={project} key={project.id} />
          ))}
        </section>
             
      </div>
    </section>
  )
}

export default Projects