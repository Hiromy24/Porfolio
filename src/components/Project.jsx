import { FaJava, FaAws, FaDatabase, FaCss3, FaJs, FaHtml5 } from 'react-icons/fa';

const iconMapping = {
  java: <FaJava />,
  aws: <FaAws />,
  sql: <FaDatabase />,
  mysql: <FaDatabase />,
  html: <FaHtml5 />,
  css: <FaCss3 />,
  js: <FaJs/>,
};

const Project = ({project}) => {
  return (

        <article key={project.id} className="system-box gridSectionTheme font-poppins">
          <header>
            <h3 className="system-box-header text-2xl relative inline-block top-[-1rem] bg-green-hir px-2"> {project.name} </h3>
          </header>
            <section className=' items-center justify-center flex flex-col'>
              <img src= {project.src} alt={project.alt} className='rounded tooltip flex h-[240px] object-cover'/>
              <span className='tooltip-text'>{project.alt}</span>
            </section>
            <p className='text-green-hir lg:min-h-18 md:min-h-24 '>{project.description}</p>

            {/*Bottom-Section*/}
            <footer className='flex justify-between'>
              {/*Box-Tools*/}
              <section className='flex gap-2 mt-2 text-4xl  '>
                {project.toolsIcons.map((tool) => (
                  <div key={tool}>
                    {iconMapping[tool]}
                    <p className='text-sm text-center uppercase pt-1'>{tool}</p>
                  </div>
                ))}
              </section >

              {/*Box-GithubLink*/}
              <section className='flex mt-2 self-center'>
                <a href={project.github} target='_blank' className='btn flex max-h-fit gap-2 px-2 items-center justify-center'> Codigo <span className='fa-brands fa-github text-4xl'></span></a>
              </section>

            </footer>
          </article>
          
  )
}

export default Project