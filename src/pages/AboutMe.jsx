import React from 'react'

const AboutMe = () => {
  return (
    <section id='aboutMe' className="f-col relative lg:flex-row">

      <div className='flex flex-col flex-1 max-container min-w-[90%] '>

        <section className='system-box flex h-[70vh] justify-between '>
            <h1 className='system-box-header absolute translate-y-[-1rem] translate-x-2 bg-green-hir px-2  '>descripcion</h1>
          <section className=' f-col w-[65%] h-[100%] pt-3  self-center justify-center gap-y-20  '>

            <section className=' mx-20'>
              <h1 className='system-header font-bold pb-2 text-[clamp(1.8rem, 10vh, 5rem)]'>Hola, soy <strong className='text-green-hir '>Henry Illescas</strong></h1>
              <p className=''>Soy un desarrollador apasionado por la <strong className='text-green-hir'>programación</strong>, el <strong className='text-green-hir'>diseño</strong>, 
              la <strong className='text-green-hir'>música</strong> y los <strong className='text-green-hir'>videojuegos</strong>. 
              Actualmente estoy aprendiendo y explorando nuevos horizontes desde España y estoy cursando un 
              grado superior en desarrollo de aplicaciones multiplataforma.
              </p>
            </section>

            <section className='flex justify-center gap-20'>
              <a href="" className='system-box-nh text-center min-w-28  px-1 py-2 font-bold bg-green-hir2'>Contactame </a>
              <a href="" className='system-box-nh text-center min-w-28  px-1 py-2 font-bold bg-green-hir2'>Ver CV</a>
            </section>

          </section>  

          <section className='flex w-[35%] self-center justify-center'>
            <img src="/src/assets/img/test.jpg" alt="" className='rounded-full  '/>
          </section>


        </section>

      </div>

    </section>
  )
}

export default AboutMe