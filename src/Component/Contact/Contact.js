import React from 'react'
import './Contact.css'
import msg_icon from '../../assets/msg-icon-ClKDHhj8.png'
import Contact_icon from '../../assets/download (7).png'
import call_icon from '../../assets/download (8).png'
import loc_icon from '../../assets/download (9).png'
import arrow from '../../assets/download (10).png'

function Contact() {

    const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "7968afa6-688b-481e-a369-30c2d5c55e45");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult(data.message);
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };

    return (
        <div className="contact">
            <div className="contact-col">
                <h3> Send us a message <img src={msg_icon} alt="" /></h3>
                <p>Feel free to reach out through contact form or find our contact information below. Your feedback, questions, and suggestions are important to us as we strive to provide exceptional service to our university community.</p>
                <ul>
                    <li>
                        <img src={Contact_icon} alt="" />
                        Contact@GreatStack.dev
                    </li>
                    <li>
                        <img src={call_icon} alt="" />
                        +1 123-456-7890
                    </li>
                    <li>
                        <img src={loc_icon} alt="" />
                        77 Massachusetts Ave, Cambridge
                        <br/>
                        MA 02139, United States
                    </li>
                </ul>
            </div>
            <div className="contact-col">
                <form onSubmit={onSubmit}>
                    <lable>Your name</lable>
                    <input type="text" name="name" placeholder="Enter your name" required />
                    <lable>Phone Number</lable>
                    <input type="text" name="Phone" placeholder="Enter your mobile number" required />
                    <lable>Your Email</lable>
                    <input type="text" name="Email" placeholder="Enter your Email id" />
                    <lable>Write your message here</lable>
                    <textarea name="massage" rows="6" placeholder="Enter your message"></textarea>
                    <button className="btn dark-btn">Submit now<img src={arrow} alt=""/></button>
                </form>
                <span>{result}</span>
            </div>
        </div>
    )
}

export default Contact
