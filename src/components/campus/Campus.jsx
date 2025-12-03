import React from 'react'
import './Campus.css'
import gallry_1 from '../../assets/gallery-1.png'
import gallry_2 from '../../assets/gallery-2.png'
import gallry_3 from '../../assets/gallery-3.png'
import gallry_4 from '../../assets/gallery-4.png'
import white_arrow from '../../assets/white-arrow.png'

const Campus = () => {
  return (
    <div className='campus'>
      <div className="gallery">
        <img src={gallry_1} alt="" />
        <img src={gallry_2} alt="" />
        <img src={gallry_3} alt="" />
        <img src={gallry_4} alt="" />
      </div>
      <button className='btn dark-btn'>See more here <img src={white_arrow} alt="" /></button>
    </div>
  )
}

export default Campus
