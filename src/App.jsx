import React from 'react'
import {Route, BrowserRouter as Router, Routes} from 'react-router-dom';
import {Home, Frontend, Backend, GameDevelopment} from './pages';
import Navbar from './components/Navbar';

const App = () => {
  return (
    <main className="bg-slate-300/20">
        <Router>
            <Navbar />
            <Routes>
            <Route path="/" element={<Home />} />
            <Route path='/frontend' element={<Frontend />} />
            <Route path='/backend' element={<Backend />} />
            <Route path='/game_development' element={<GameDevelopment/>}/>

            </Routes>
        </Router>
    </main>
    
  )
}

export default App