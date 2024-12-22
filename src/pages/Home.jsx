import React from 'react'
import Loader from '../components/Loader'
import Room2 from '../models/Room2'
import AboutMe from './AboutMe'
import Projects from './Projects'
import Dock from '../components/Dock'
import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'
import { OrbitControls } from '@react-three/drei'
{/*
  <div className="absolute top-28 left-0 right-0 z-10 flex items-center justify-center">
  POPUP
</div>
*/}
const Home = () => {

  const adjustRoomForScreenSize = () => {
    let screenScale = null; 
    let screenPosition = [5, 0, -0.8];
    let rotation = [0,4.7, 0];

    if (window.innerWidth < 768) {
      screenScale = [0.9, 0.9, 0.9];
    } else {
      screenScale = [1, 1, 1];
    }
    return [screenScale, screenPosition, rotation ]
  }
  const [RoomScale, RoomPosition, rotation] = adjustRoomForScreenSize();

  return (
    
    <section id = 'home' className="w-full h-screen relative hirBg">
      <Canvas 
      className="w-full h-screen bg-transparent"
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
                    const maxX = 4.7;
                    position.x = Math.max(minX, Math.min(maxX, position.x));
                    position.y = 1.5;
                    position.z = 4.7;
                    const deltaX = e.target.target.x - position.x;
                    const deltaY = e.target.target.y - position.y; 
      
                    if (position.x === minX && deltaX < 0) {
                      position.x = minX; 
                      e.target.target.x = minX; 
                    }
                    if (position.x === maxX && deltaX > 0) {
                      position.x = maxX; 
                      e.target.target.x = maxX; 
                    }
                  }}
      enableDamping={true} 
      enableZoom={false}
      minAzimuthAngle={6.2}
      setAzimuthalAngle={6.25}
      maxAzimuthAngle={6.3}
      minPolarAngle={1.1}
      setPolarAngle={1.15}
      maxPolarAngle={1.2}
      />
        </Suspense>
      </Canvas>
      <AboutMe/>
      <Projects/>
      <Dock/>
    </section>
  )
}

export default Home