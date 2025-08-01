import React, { useEffect, useState } from 'react'
import './Scroll.css'

function Scroll() {

    const [scrollPercentage, setScrollPercentage] = useState(0)

    function handleScrollPercentage() {
        console.log(
          document.body.scrollTop,
          document.documentElement.scrollTop, 
          document.documentElement.scrollHeight, 
          document.documentElement.clientHeight
        );
    
        const Percentage = document.body.scrollTop || document.documentElement.scrollTop
    
        const Height = document.documentElement.scrollHeight - document.documentElement.clientHeight
    
       setScrollPercentage((Percentage/Height) * 100) 
      }

      console.log(scrollPercentage);

      useEffect(() => {
        window.addEventListener("scroll", handleScrollPercentage);
    
        return () => {
          window.removeEventListener("scroll", () => {
    
          })
        }
      })

    return (
        <div className="top-container">
          <div className="scroll-progress-tracking-container">
            <div className="current-progress-bar" style={{width:`${scrollPercentage}%`}}></div>
          </div>
        </div>
    )
}

export default Scroll
