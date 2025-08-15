import React from 'react';
import './Hero.css';

//hero section
function Hero() {
    return (
        <section className="heroSection">
            <div className="heroContainer">
                <h1 className="heroTitle">Parjad Minooei</h1>
                <p className="heroSubtitle">Full-Stack Web Developer</p>
                <a href="#contact" className="heroButton">Get In Touch</a>
            </div>
        </section>
    );
}

export default Hero;