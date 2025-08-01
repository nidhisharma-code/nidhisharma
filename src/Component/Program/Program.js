import React from 'react'
import './Program.css'
import program_1 from '../../assets/program-1-DA_EvTPy.png'
import program_2 from '../../assets/program-2-DRqwF0EM.png'
import program_3 from '../../assets/program-3-C0g4YULi.png'
import program_icon1 from '../../assets/download (1).png'
import program_icon2 from '../../assets/download (2).png'
import program_icon3 from '../../assets/download (3).png'

function Program() {
  return (
    <div className="programs">
       
      <div className='program'>
        <img src={program_1} alt="" />
        <div className='caption'>
            <img src={program_icon1} alt="" />
            <p>Graduation Degree</p>
        </div>
      </div>
      <div className='program'>
        <img src={program_2} alt="" />
        <div className='caption'>
            <img src={program_icon2} alt="" />
            <p>Masters Degree</p>
        </div>
      </div>
      <div className='program'>
        <img src={program_3} alt="" />
        <div className='caption'>
            <img src={ program_icon3} alt="" />
            <p>Post Graduation</p>
        </div>
      </div>
      </div>
   
  )
}

export default Program
