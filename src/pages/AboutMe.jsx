import React from 'react'

const AboutMe = () => {
  return (
    <section  id='aboutMe' className="relative flex lg:flex-row flex-col ">
      <div className="flex-1  min-w-[90%] flex flex-col max-container">
        <h1 className="text-4xl shadow-frontend no-text-cursor self-center">Sobre Mi</h1>
        <section className='flex justify-between h-screen'>
          <section className='system-box w-[60%]'>
            <h1 className='system-box-header text-2xl'>Henry Illescas</h1>
          </section>
          <section className='system-box w-[20%] h-[70%]'>
            
          </section>
        </section>

      </div>
    </section>
  )
}

export default AboutMe