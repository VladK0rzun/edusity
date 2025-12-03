import React from 'react'
import { useState } from 'react';
import './Contact.css'
import msg_icon from '../../assets/msg-icon.png'
import email_icon from '../../assets/emai-icon.png'
import phone_icon from '../../assets/phone-icon.png'
import geo_icon from '../../assets/geo-icon.png'
import white_arrow from '../../assets/white-arrow.png'

const Contact = () => {

const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending...");
    const formData = new FormData(event.target);
    formData.append("access_key", "d19fe489-4144-4ecc-8b7f-e16bd1d589a6");

    const res = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    body: formData
  }).then((res) => res.json());

  if (res.success) {
    console.log("Success", res);
    setResult(res.message);
    event.target.reset();
  }else{
    console.log("Error", res);
    setResult(res.message);
  };
    };



  return (
    <div className='contact'>
        <div className='contact-col'>
            <h3>Send us a message <img src={msg_icon} alt="" /></h3>
            <p>
                Feel free to reach out through contact form or find our contact information below. 
                Your feedback, questions, and suggestions are important to us as we strive to provide 
                exceptional service to our university community.
            </p>
            <ul>
                <li><img src={email_icon} alt="" />Contacht@mail.com</li>
                <li><img src={phone_icon} alt="" />+380999999999</li>
                <li><img src={geo_icon} alt="" />USA, some street</li>
            </ul>
        </div>
        <div className='contact-col'>
            <form onSubmit={onSubmit}>
                <label>Your name</label>
                <input type="text" name='name' placeholder='Enter your name' required/>
                <label>Phone Number</label>
                <input type="tel" name='phone' placeholder='Enter your phone number' required/>
                <label>Write your message here</label>
                <textarea name="message" row="6" placeholder='Enter your message' required></textarea>
                <button type='submit' className='btn dark-btn'>Submit now <img src={white_arrow} alt="" /></button>
            </form>
            <span>{result}</span>
        </div>
    </div>
  )
}

export default Contact
