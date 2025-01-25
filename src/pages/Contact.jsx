import React from 'react'

const Contact = () => {
  return (
    <section className='w-full system-box bg-system absolute translate-x-[100vw] '>
        <h1 className='system-box-header'>contacto</h1>
        <section className='p-4 f-col gap-1 '>
            <a target='_blank' 
               href='www.linkedin.com/in/henry-illescas'
               className='underline underline-offset-4 hover:opacity-65'
            >
            <span className='fa-brands fa-linkedin underline-offset-4 underline'></span> Henry Illescas
            </a>
            <p><span className='fa-solid fa-envelope'></span> henryillescas24@gmail.com </p>
            <p><span className='fa-solid fa-phone '></span> +34 672 50 33 15</p>
        </section>
    </section>
  )
}

export default Contact