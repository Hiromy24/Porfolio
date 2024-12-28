import React from 'react'

const AboutMe = () => {
  return (
    <section  id='aboutMe' className="relative flex lg:flex-row flex-col ">
      <div className='flex-1  min-w-[90%] flex flex-col max-container '>
        <h1 className='self-center text-4xl'>Sobre mi</h1>
        <section className='flex justify-between  '>
          <section className='system-box w-[60%] pt-3'>
            <h1 className='system-box-header absolute translate-y-[-1.55rem] translate-x-2 bg-green-hir px-2  '>descripcion</h1>
            <h1>Henry Raul Illescas Eras</h1>
          </section>
          <section className='system-box w-[20%] pt-3'>
          <h1 className='system-box-header absolute translate-y-[-1.55rem] translate-x-2 bg-green-hir px-2  '>avatar</h1>
          </section>
        </section>

      </div>
    </section>
  )
}

export default AboutMe