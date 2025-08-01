import React, { useState } from 'react'
import Navbar from './Component/Navbar/Navbar'
import Hero from './Component/Hero/Hero'
import Program from './Component/Program/Program'
import Tittle from './Component/Tittle/Title'
import About from './Component/About/About'
import Campus from './Component/Campus/Campus'
import Testimonials from './Component/Testimonials/Testimonials'
import Contact from './Component/Contact/Contact'
import Footer from './Component/Footer/Footer'
import Video from './Component/Videoplayer/Video'
import Scroll from './Component/Scroll/Scroll'


const App = () => {

  const [PlayState, setPlayState] = useState(false);
  return (
    <div>
        <Scroll/>
      <Navbar/>
     
      <Hero/>
      
      <Tittle subTitle="Our PROGRAM" title="What We Offer" />
      <Program/>
      <About setPlayState={setPlayState}/>
      <Tittle subTitle="GALLERY" title="Campus Photos" />
      <Campus/>
      <Tittle subTitle="TESTIMONIALS" title="What Student Says" />
      
      <Testimonials/>
      
  
      <Tittle subTitle="CONTACT US" title="Get in Touch" />
      <Contact/>
      <Footer/>
     <Video  PlayState={PlayState} setPlayState={setPlayState}/>
    </div>
  )
}

export default App

