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

const Project = ({project}) => {
  return (

        <section key={project.id} className="system-box bg-system px-4 pb-2 f-col ">
            <h1 className="system-box-header text-xl" >{project.name}</h1>
            <section className=' items-center justify-center f-col mt-5 flex-1 mb-6  '>
              <img src= {project.src} alt={project.alt} className='rounded-sm tooltip h-full object-cover  '/>
              <span className='tooltip-text'>{project.alt}</span>
            </section>
            <p className='lg:min-h-18 md:min-h-24 '>{project.description}</p>
            <section className='flex justify-between'>

              <section className='flex gap-2 mt-2 text-4xl   '>
                {project.toolsIcons.map((tool) => (
                  <div key={tool}>
                    {iconMapping[tool]}
                    <p className='text-sm text-center uppercase pt-1'>{tool}</p>
                  </div>
                ))}
              </section >
              <section className='flex mt-2 self-center'>
                <a href={project.github} target='_blank' className='a-style rounded py-0.5 flex max-h-fit gap-2 px-2 items-center justify-center'>
                <span className='fa-solid fa-arrow-up rotate-45'/> Codigo 
                <span className='fa-brands fa-github text-4xl'>
                  </span></a>

              </section>
            </section>
          </section>
          
  )
}

export default Project