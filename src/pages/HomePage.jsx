import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import ProjectList from '../components/ProjectList';
import Footer from '../components/Footer';
import SkillList from '../components/SkillList'; 
import Contact from '../components/Contact';

//home page renders all components in this page and returns it to app.jsx
function HomePage() {
    return (
        <>
            <Header />
            <main>
                    <Hero />
                <div id="projects">
                    <ProjectList />
                </div>
                <div id="skills">
                    <SkillList /> 
                </div>
                <div id="contact">
                    <Contact /> 
                </div>
            </main>
            <Footer />
        </>
    );
}

export default HomePage;