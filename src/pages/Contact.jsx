import React from 'react'

const Contact = () => {
  return (
    <section className='w-full system-box bg-system absolute translate-x-[100vw]   '>
        <h1 className='system-box-header'>contacto</h1>
        <section className='p-4 flex flex-col-reverse justify-between '>

          <section className='f-col gap-1 mt-8 p-clamp'>
              <a target='_blank' 
                href='www.linkedin.com/in/henry-illescas'
                className='underline underline-offset-4 hover:opacity-65 text-green-hir'
                >
              <span className='fa-brands fa-linkedin underline-offset-4 underline'></span> Henry Illescas
              </a>
              <p><span className='fa-solid fa-envelope'></span> henryillescas24@gmail.com </p>
              <p><span className='fa-solid fa-phone '></span> +34 672 50 33 15</p>
          </section>
          <section className='flex flex-col md:flex-row w-full  md:justify-between   '>

            <img src="/assets/img/henryIllescas.webp" alt="Foto de Henry Illescas" className='rounded-full flex w-[70%] sm:w-[35%] self-center justify-center'/>
            <p className='w-full md:w-[50%] lg:[70%] mt-8 md:mt-0  md:mr-10 self-center p-clamp'>
              <span className='text-green-hir'>¡Gracias por visitar mi porfolio!</span> Siempre estoy abierto a conocer nuevas personas o colaborar en proyectos interesantes. Si tienes algo en mente, no dudes en escribirme. Prometo responder lo antes posible. </p>
          </section>
        </section>
 
    </section>
  )
}

export default Contact