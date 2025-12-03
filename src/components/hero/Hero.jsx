import React from 'react'
import './Hero.css'
import dark_Arrow from '../../assets/dark-arrow.png'

const Hero = () => {
  return (
    <div className='hero container'>
      <div className="hero-text">
        <h1>We Ensure better education for a better world</h1>
        <p>Our cutting-edge curriculum is designed to empower students with
            the skills and knowledge they need to thrive in a rapidly 
            changing world.
        </p>
        <button className='btn'>Explore more <img src={dark_Arrow} alt="" /></button>
      </div>
    </div>
  )
}

export default Hero
