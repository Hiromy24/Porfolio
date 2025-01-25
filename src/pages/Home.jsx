import React from 'react'
import AboutMe from './AboutMe'
import Projects from './Projects'
import Contact from './Contact'
import Dock from '../components/Dock'
import Experience from './Experience'

//import Loader from '../components/Loader'
//import Room2 from '../models/Room2'
//import { Canvas } from '@react-three/fiber'
//import { Suspense } from 'react'
//import { OrbitControls } from '@react-three/drei'
//import { scrollTo } from '../util/Tools'
const Home = () => {
//  const adjustRoomForScreenSize = () => {
//  
//    let screenScale = null; 
//    let screenPosition = [5, 0, -0.8];
//    let rotation = [0,4.702, 0];
//
//    if (window.innerWidth < 768) {
//      screenScale = [0.9, 0.9, 0.9];
//    } else {
//      screenScale = [1, 1, 1];
//    }
//    return [screenScale, screenPosition, rotation ]
//  }
//  const [RoomScale, RoomPosition, rotation] = adjustRoomForScreenSize();

  return (
    <main id = 'home' className="wrapper  flex flex-col py-24 space-y-8 transition-all ">
{/* 
  <section className='system-box aspect-video max-h-[80vh] system-box-header after:content-["home"] after:absolute after:top-[80px] after:ml-4  '>
        <Canvas 
        className="bg-transparent "
        camera={{near:0.1, far:300} }
        >
          <Suspense fallback= {<Loader/>}>
            <ambientLight intensity={2}/>
            <directionalLight position={[0,0.3,2.5]} intensity={5}/>x

            <Room2
              position = {RoomPosition}
              scale = {RoomScale}
              rotation = {rotation}
              />
        <OrbitControls 
                    onChange={(e) => {
                      const { position } = e.target.object; 
                      const minX = -4.4; 
                      const maxX = 4.4;
                      position.x = Math.max(minX, Math.min(maxX, position.x));
                      position.y = 1.5;
                      position.z = 4.7;
                      const deltaX = e.target.target.x - position.x;

                      if (position.x === minX && deltaX < 0  ) {
                        position.x = minX; 
                        e.target.target.x = minX; 
                      }
                      if (position.x === maxX && deltaX > 0 ) {
                        position.x = maxX; 
                        e.target.target.x = maxX; 
                      }
                    }}
                    enableDamping={true} 
                    enableZoom={false}
                    minAzimuthAngle={6.27}
                    setAzimuthalAngle={6.27}
                    maxAzimuthAngle={6.27}
                    minPolarAngle={1.13}
                    setPolarAngle={1.13}
                    maxPolarAngle={1.13}
                    />
          </Suspense>
        </Canvas>
      </section> 

      
      
      <button id='down-arrow'  className='self-center p-4 fa-solid fa-arrow-right rotate-90 text-center rounded-full bg-green-hir2 animate-pulse ' 
        onClick={(e) => {
          scrollTo('aboutMe');
          e.currentTarget.classList.add('fade');}}
          ></button>
          */}  
      <AboutMe/>
      <Experience/>
      <Projects/>
      <button className=' absolute fa-solid fa-arrow-right translate-x-[92vw]  text-2xl rotate-180 a-style py-1 px-1.5   '
        onClick={() => {document.getElementById("home").classList.remove("translate-x-[-100vw]")} }
      ></button>

      <Contact/>
      <Dock/>
    </main>
  )
}

export default Home