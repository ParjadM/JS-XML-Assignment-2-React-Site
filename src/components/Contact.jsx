import React from 'react';
import './Contact.css';


//contact section
function Contact() {
    return (
        <section className="contactSection">
            <div className="contactContainer">
                <h2>Get In Touch</h2>
                <p className="contactIntro">
                    I'm currently open to new opportunities. If you have a question or just want to say hi, feel free to reach out!
                </p>
                <a href="mailto:Parjad@Humber.ca" className="emailLink">Parjad@Humber.ca</a>
                {/* Contact Form */}
                <form className="contactForm">
                    <input type="text" name="name" placeholder="Your Name" required />
                    <input type="email" name="email" placeholder="Your Email" required />
                    <textarea name="message" placeholder="Your Message" rows="5" required></textarea>
                    <button type="submit" className="submitButton">Send Message</button>
                </form>
            </div>
        </section>
    );
}

export default Contact;