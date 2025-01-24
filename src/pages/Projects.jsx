import React, {useState} from 'react'
import projectData from '../data/projects.json'
import Project from '../components/Project'
import Technologies from '../components/Technologies'
import useFilteredProjects from '../util/useFilteredProjects'
const Projects = () => {


  const {
    filteredProjects,
    activeCategory,
    setActiveCategory,
    searchQuery,
    setSearchQuery,
    selectedTechnologies,
    setSelectedTechnologies,
    uniqueTechnologies,
  } = useFilteredProjects(projectData);

  return (
    <section id='projects' className="f-col lg:flex-row relative mt-8 ">
      <div className="f-col flex-1 ">
        <h1 className=" text-4xl shadow-frontend no-text-cursor self-center">Mis Proyectos</h1>

        <Technologies 
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          selectedTechnologies={selectedTechnologies}
          setSelectedTechnologies={setSelectedTechnologies}
          uniqueTechnologies={uniqueTechnologies}
          />

        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3  gap-2 gap-y-4 mt-8">
        {filteredProjects.map((project) => (
            <Project project={project} key={project.id} />
          ))}
        </section>
             
      </div>
    </section>
  )
}

export default Projects