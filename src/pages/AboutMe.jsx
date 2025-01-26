import React from 'react'

const AboutMe = () => {
  return (
    <section id='aboutMe' className="system-box bg-system scroll-m-4">
      <h1 className='system-box-header'>descripción</h1>
      <div className='f-col flex-1'>
        <section  className=' md:flex my-20  md:my-40   md:px-4 justify-between   '>
          <section className= 'flex  flex-col-reverse md:flex-row gap-2 md:gap-4 mx-3 sm:mx-6 '>

            <section className=' f-col w-full md:w-[65%] h-[100%] pt-3  self-center justify-center gap-8 md:gap-y-20  '>
              <section >
                <h1 className='h1-clamp font-bold pb-2 '>Hola, soy <strong className='text-green-hir '>Henry Illescas</strong></h1>
                <p className='p-clamp text-left'>Soy un desarrollador apasionado por la <strong className='text-green-hir'>programación</strong>, el <strong className='text-green-hir'>diseño</strong>, 
                la <strong className='text-green-hir '>música</strong> y los <strong className='text-green-hir'>videojuegos</strong>. 
                Actualmente estoy aprendiendo y explorando nuevos horizontes desde España y estoy cursando un 
                grado superior en desarrollo de aplicaciones multiplataforma.
                </p>
              </section>
              <section className='flex justify-center gap-5 md:justify-center md:gap-20  '>
                <button 
                  
                  className='a-style  text-center px-1 py-2 flex-1 max-w-40 '
                  onClick={() => {
                    document.getElementById('home').classList.add('translate-x-[-100vw]')}
                  }
                >
                  Contáctame 
                </button>
                <a 
                  href="/assets/files/henryIllescas-CV.pdf" 
                  target='_blank' 
                  className='a-style  text-center px-1 py-2 flex-1 max-w-40'>

                  <span className='fa-solid fa-arrow-up rotate-45'/> Ver CV 
                </a>
              </section>
            </section>  
            
            <section className='flex w-[70%] sm:w-[35%] self-center justify-center'>
              <img src="/assets\img\henryIllescas.webp" alt="" className='rounded-full  '/>
            </section>
          </section>
        </section>

      </div>

    </section>
  )
}

export default AboutMe