import React from 'react'

const Projects = () => {
  return (
    <section className="relative flex lg:flex-row flex-col ">
      <div className="flex-1  min-w-[90%] flex flex-col max-container">
        <h1 className="head-text shadow-frontend no-text-cursor pb-2">Mis Proyectos</h1>
        <section>
          <ul className="flex gap-3 h-14 bg-white text-black-500 font-bold items-center justify-center 
          rounded-lg max-w-fit px-3 border-solid border-4 border-green-800">
            <li className="">Todos mis Proyectos</li>
            <li className="">Frontend</li>
            <li className="">Backend</li>
            <li className={({TabActive})}>Game Development</li>
          </ul>
        </section>

      </div>
    </section>
  )
}

export default Projects