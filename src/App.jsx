
import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router'
import Home from './pages/Home'


const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/about" element={<h1>About Page</h1>} />
        <Route path="/contact" element={<h1>Contact Page</h1>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
