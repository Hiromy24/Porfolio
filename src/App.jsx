import React from 'react'
import {BrowserRouter, Route, BrowserRouter as Router, Routes} from 'react-router-dom';
import {Home} from './pages';
import Navbar from './components/Navbar';

const App = () => {
  return (
        <BrowserRouter basename="/Porfolio">
            <Navbar/>
            <Routes>
            <Route path="/" element={<Home />} />
            </Routes>
        </BrowserRouter>
    
  )
}

export default App