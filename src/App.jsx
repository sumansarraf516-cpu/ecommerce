import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Navbar from "./components/Navbar";
import Footer from './components/Footer.jsx'
import Aboutpage from  './pages/aboutpage'
import Homepage from './pages/Homepage.jsx';
import {  Route, Routes } from "react-router-dom";
import Pagenotfound from './pages/PageNotFound'
import Services from  './pages/Services'
import statistics from'../component/statistics';
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <hero />
    <img src={heroimage} alt= "Technology"/>
    <statistics/>
    <Navbar/>
{/*    
    <Pagenotfound/>
    <Services/> */}
      <Routes>
    <Route path='/' element={<Homepage/>} />
    <Route path='/about' element={<Aboutpage/>}/>
    <Route path='/services' element={<Services/>}/>
    <Route path='*' element={<Pagenotfound/>}/>
      </Routes>
      <Footer/>
    </>
  )
}

export default App
