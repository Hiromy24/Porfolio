import React from 'react'
import { Canvas } from '@react-three/fiber'
import Loader from '../components/Loader'
import Island from '../models/Island'
import { Suspense } from 'react'

{/*
  <div className="absolute top-28 left-0 right-0 z-10 flex items-center justify-center">
  POPUP
</div>
*/}
const Home = () => {

  const adjustIslandForScreenSize = () => {
    let screenScale = null
    let screenPosition = [-6, -4.5, 2];
    let rotation = [0.4, 1.9, 0];

    if (window.innerWidth < 768) {
      screenScale = [0.9, 0.9, 0.9];
    } else {
      screenScale = [1, 1, 1];
    }
    return [screenScale, screenPosition, rotation ]
  }
  const [islandScale, islandPosition, rotation] = adjustIslandForScreenSize();
  return (
    <section className="w-full h-screen relative">
      <Canvas 
      className="w-full h-screen bg-transparent"
      camera={{near:0.1, far:1000}}
      >
        
        <Suspense fallback= {<Loader/>}>
          <directionalLight position={[0.5,1,3]} intensity={3}/>
          <ambientLight intensity={0.5}/>
          <hemisphereLight skyColor="#b1e1ff" groundColor="000000"intensity={1}/>


          <Island
            position = {islandPosition}
            scale = {islandScale}
            rotation = {rotation}
          />
        </Suspense>
      </Canvas>
    </section>
  )
}

export default Home