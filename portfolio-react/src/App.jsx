import { useState } from 'react'
import '/src/styles/stylesheet.css'
import Home from './components/Home';
import Header from './components/Header';
import CustomCursor from './CustomCursor';
import ScrollTrigger from './gsap/ScrollTrigger';


function App() {


  return (
    <div
      className="App"
    >
      <CustomCursor></CustomCursor>
      <Header></Header>
      <Home></Home>
      <ScrollTrigger> </ScrollTrigger>
    </div>
  )
}

export default App
