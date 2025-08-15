import React, { useState, useEffect } from 'react';
import './SkillList.css';

function SkillList() {
    const [skills, setSkills] = useState([]);
     const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        //fetch skills from api/skills
        const apiUrl = 'https://assignment-1-portfolio-admin-3.onrender.com/api/skills';

        fetch(apiUrl)
            .then(response => response.json())
            .then(data => {
                setSkills(data);
                setIsLoading(false);
            })
            .catch(error => {
                console.error("Failed to fetch skills:", error);
                setIsLoading(false);
            });
    }, []);
    //loading screen for skills
    if (isLoading) {
        return <div>Loading skills...</div>;
    }


    //skill list section
    return (
        <section className="skillListSection">
            <h2>My Skills</h2>
            <div className="skillGrid">

                {skills.map(skill => (
                    <div key={skill._id} className="skillCard">

                        <h4 className="skillName">{skill.name}</h4>
                       <p className="skillLevel">Level: {skill.level}</p>
                         <p className="skillTech">Primary Technology: {skill.technology}</p>
                    
                    </div>
                ))}
            </div>
        </section>
    );
}

export default SkillList;