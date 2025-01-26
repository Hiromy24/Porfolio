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
                    Técnico superior en desarrollo de aplicaciones multiplataforma - UEM
                    </h2>
                    <p>Constantemente ampliando mis conocimientos en la <a href='https://universidadeuropea.com/' target='_blank' className='underline underline-offset-4 text-green-hir'>Universidad Europea de Madrid</a> en el área de programación Back-end y Front-end en diversas tecnologías tales como Java, Python, Swift, HTML, CSS, bases de datos SQL y frameworks como Hibernate y JPA.</p>
                    <p>2023<span>-</span>Actualidad</p>
                </article>
                <article className='md:experienceArticle'>
                    <h2 >GameJams MadridInGame</h2>
                    <p>Trabaje en equipo para desarrollar un videojuego en un plazo de 48 horas, en esta experiencia aprendí a afrontar los problemas de la programación, el diseño y la planificación del desarrollo de un videojuego y también me enseño a trabajar bajo presión y mi resolución de problemas.    </p>
                    <p>2024<span>-</span>2025</p>
                </article>
                <article className='md:experienceArticle'>
                    <h2 >ProgramaMe</h2>
                    <p>Dirigido para estudiantes de FP, 
                      mi equipo "StackOverFlowError" y yo participamos en la <a href='https://programame.com/2024/reg/villaviciosa/marcador/' target='_blank' className='underline underline-offset-4 text-green-hir'>edición regional del 2024</a>, 
                      puse a prueba mis habilidades y lógica programando en Java para resolver problemas de programación en un tiempo limitado.                                            
                      </p>
                    <p>2024<span>-</span>2025</p>
                </article>
            </section>
        </section>
    )
}
export default Experience