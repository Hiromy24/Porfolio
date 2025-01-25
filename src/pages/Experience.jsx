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
    
        <section className="system-box bg-system">
            <h1 className='system-box-header'>experiencia</h1>
            <section id="experienceContainer" ref={containerRef} className='grid grid-rows md:grid-cols-3  my-1 mx-5  sm:mx-15 md:mx-3 p-4 justify-center gap-8 invisible   '>
                <article className='md:experienceArticle'>
                    <h2>
                        Tecnico superior en desarollo de aplicaciones multiplataforma - UEM
                    </h2>
                    <p>Constantemente ampliando mis conocimientos en la <a href='https://universidadeuropea.com/' target='_blank' className='underline underline-offset-4 text-green-hir'>Universidad Europea de Madrid</a> en el area de programacion Backend y Frontend en diversas tecnologias tales como Java, Python, Swift, Html, Css, bases de datos SQL y frameworks como Hibernate y JPA.</p>
                    <p>2023<span>-</span>Actualidad</p>
                </article>
                <article className='md:experienceArticle'>
                    <h2 >GameJams MadridInGame</h2>
                    <p>Trabaje en equipo para desarrollar un videojuego en un plazo de 48 horas, en esta experiencia aprendi a afrontar los problemas de la programacion, el diseño y la planificacion del desarrollo de un videojuego y tambien me enseño a trabajar bajo presion y mi resolucion de problemas.    </p>
                    <p>2024<span>-</span>2025</p>
                </article>
                <article className='md:experienceArticle'>
                    <h2 >ProgramaMe</h2>
                    <p>veamos</p>
                    <p>2023<span>-</span>2025</p>
                </article>
            </section>
        </section>
    )
}
export default Experience