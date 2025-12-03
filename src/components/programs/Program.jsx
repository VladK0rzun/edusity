import React from 'react'
import './Program.css'
import program1 from '../../assets/program-1.png'
import program2 from '../../assets/program-2.png'
import program3 from '../../assets/program-3.png'
import program1icon from '../../assets/program-1-icon.png'
import program2icon from '../../assets/program-2-icon.png'
import program3icon from '../../assets/program-3-icon.png'

const Program = () => {
  return (
    <div className='programs'>  
      <div className="program">
        <img src= {program1} alt=""/>
        <div className="caption">
            <img src={program1icon} alt=""/>
            <p>Graduation Degree</p>
        </div>
      </div>
      <div className="program">
        <img src= {program2} alt=""/>
        <div className="caption">
            <img src={program2icon} alt=""/>
            <p>Masters Degree</p>
        </div>
      </div>
      <div className="program">
        <img src= {program3} alt=""/>
        <div className="caption">
            <img src={program3icon} alt=""/>
            <p>Post Graduation</p>
        </div>
      </div>
    </div>
  )
}

export default Program
