import React from 'react'
import { useRef, useEffect } from 'react';


const Experience = () => {
        const containerRef = useRef(null);
        useEffect(() => {
          const observer = new IntersectionObserver(
            ([entry]) => {
              if (entry.isIntersecting) {
                entry.target.classList.add("fadeIn");
                entry.target.classList.remove("invisible");
              }
            },
            { threshold: 0.75 } 
          );
      
          if (containerRef.current) {
            observer.observe(containerRef.current);
          }
      
          return () => {
            if (containerRef.current) {
              observer.unobserve(containerRef.current);
            }
          };
        }, []);
    return (
    
        <section className=" system-box system-box-header before:content-['experiencia'] relative">
            <section id="experienceContainer" ref={containerRef} className='flex flex-col md:flex-row items-stretch my-8 mx-1 md:mx-4 p-4 justify-center gap-10 invisible   '>
                <article >
                    <h1 className='' >
                        Tecnico superior en desarollo de aplicaciones multiplataforma-UEM
                    </h1>
                    <p>Constantemente ampliando mis conocimientos en la <a href='https://universidadeuropea.com/' target='_blank' className='underline underline-offset-4 text-green-hir'>Universidad Europea de Madrid</a> en el area de programacion Backend y Frontend en diversas tecnologias tales como Java, Python, Swift, Html, Css, bases de datos SQL y frameworks como Hibernate y JPA.</p>
                    <p>2023<span>-</span>Actualidad</p>
                </article>
                <div className='border my-4 rounded-full'></div>
                <article>
                    <h1 >GameJams MadridInGame</h1>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Eum alias esse nemo, quae iure ea expedita harum modi ratione. Odit ea reprehenderit doloremque pariatur laboriosam placeat accusantium cupiditate qui recusandae?</p>
                    <p>2024<span>-</span>2025</p>
                </article>
                <div className='border my-4 rounded-full' ></div>

                <article>
                    <h1 >ProgramaMe</h1>
                    <p>Lorem ipsum dolor, sit amet comom tu  consectetur adipisicing elit. Officiis voluptatem ratione, deserunt corrupti culpa molestias distinctio sint vitae sit vel quas et ut explicabo eos totam. Assumenda minus beatae animi.</p>
                    <p>2023<span>-</span>2025</p>
                </article>
            </section>
        </section>
    )
}
export default Experience