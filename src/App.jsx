import React from 'react'
import {Route, BrowserRouter as Router, Routes} from 'react-router-dom';
import {Home, AboutMe, Backend, GameDevelopment} from './pages';
import Navbar from './components/Navbar';

const App = () => {
  return (
    <main className="bg-green-hir">
        <Router>
            <Navbar/>
            <Routes>
            <Route path="/" element={<Home />} />
            <Route path='/aboutMe' element={<AboutMe />} />
            <Route path='/backend' element={<Backend />} />
            <Route path='/game_development' element={<GameDevelopment/>}/>

            </Routes>
        </Router>
    </main>
    
  )
}

export default App