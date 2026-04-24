import React from 'react'
import './Contact.css'
import msg_Icon from '../../assets/msg-icon.png'
import mail_Icon from '../../assets/mail-icon.png'
import phone_Icon from '../../assets/phone-icon.png'
import location_Icon from '../../assets/location-icon.png'
import whiteArrow from '../../assets/white-arrow.png'

const Contact = () => {

  const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "7d04f6fe-623e-4df1-8502-1e9a90ea6c40");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };

  return (
    <div className='contact'>
        <div className='contact-col'>
          <h3>Send us a message <img src={msg_Icon} alt="" /></h3>
          <p>Feel free to reach out through contact form or find our contact 
             information below. Your feedback, questions, and suggestions are 
             important to us as we strive to provide exceptional service to our
              university community.</p>
          <ul>
            <li><img src={mail_Icon} alt="" />Contact@Nunununu.com</li>
            <li><img src={phone_Icon} alt="" />+1 123-456-7890</li>
            <li><img src={location_Icon} alt="" />77 Massachusetts Ave, Cambridge<br/>MA 02139, United States</li>
          </ul>
        </div>
        <div className='contact-col'>
          <form onSubmit={onSubmit}>
            <label>Your name</label>
            <input type="text" name='name' placeholder='Enter your name' required/>
            <label>Phone Number</label>
            <input type="tel" name='phone' placeholder='Enter your mobile number' required/>
            <label>Write your messages here</label>
            <textarea name="message" rows="6" placeholder='Enter your message' required></textarea>
            <button type='submit' className='btn dark-btn'>Submit now <img src={whiteArrow} alt="" /></button>
          </form>
          <span>{result}</span>
        </div>
    </div>
  )
}

export default Contact