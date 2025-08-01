import React, { useRef } from 'react'
import './Video.css'
import video from '../../assets/college-video-6XtGR-D3.mp4'


function Video({PlayState , setPlayState}) {

    const player = useRef(null);
    const closePlayer =(e)=>{
     if(e.target === player.current){
         setPlayState(false)
     }
    }

  return (
    <div className={`video-player${PlayState?'' : 'hide' } ${PlayState?'' :'footer-video'}`} ref={player} onClick={closePlayer} >
      <video src={video} autoPlay muted controls></video>
    </div>
  )
}

export default Video
