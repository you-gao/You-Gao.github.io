import React from 'react';
import {Route, Routes } from 'react-router-dom';
import Home from './home/Home';
import About from './about/AboutNew';
import Work from './work/Work';
import Projects from './projects/Projects';
import './App.css'; 

function App() {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/work" element={<Work />} />
            <Route path="/projects" element={<Projects />} />
        </Routes>
    );
}

export default App;