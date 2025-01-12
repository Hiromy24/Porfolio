import React from 'react'

const AboutMe = () => {
  return (
    <section  id='aboutMe' className="relative flex lg:flex-row flex-col ">
      <div className='flex flex-col flex-1  min-w-[90%] max-container '>
        <section className='system-box flex h-[70vh] justify-between '>
            <h1 className='system-box-header absolute translate-y-[-1rem] translate-x-2 bg-green-hir px-2  '>descripcion</h1>
          <section className=' flex flex-col w-[65%] h-[100%] pt-3  self-center justify-center gap-y-20  '>
            <section className=' mx-20'>
              <h1 className='text-5xl font-bold pb-2 '>Hola, soy <span className='text-green-hir'>Henry Illescas</span></h1>
              <p>
              Soy un desarrollador apasionado por la programación, el diseño, la música y los videojuegos. 
              Siempre disfruto al aprender algo. Actualmente estoy viviendo en España y estoy cursando un 
              grado superior en desarrollo de aplicaciones multiplataforma 
              </p>
            </section>
            <section className='flex justify-center gap-20'>
              <a href="" className='system-box-nh  text-center min-w-28  px-1 py-2  font-bold bg-green-hir2'>Contactame </a>
              <a href="" className='system-box-nh  text-center min-w-28  px-1 py-2  font-bold bg-green-hir2'>Ver CV</a>
            </section>
          </section>  
          <section className='w-[35%] self-center flex justify-center'>
            <img src="/src/assets/img/test.jpg" alt="" className='rounded-full  '/>
          </section>


        </section>

      </div>
    </section>
  )
}

export default AboutMe