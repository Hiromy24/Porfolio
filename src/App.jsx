import React from 'react'
import {BrowserRouter, Route, BrowserRouter as Router, Routes} from 'react-router-dom';
import {Home, AboutMe, Projects, GameDevelopment} from './pages';
import Navbar from './components/Navbar';

const App = () => {
  return (
        <BrowserRouter>
            <Navbar/>
            <Routes>
            <Route path="/" element={<Home />} />
            </Routes>
        </BrowserRouter>
    
  )
}

export default App