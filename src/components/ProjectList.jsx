import React, { useState, useEffect } from 'react';
import ProjectCard from './ProjectCard';
import './ProjectList.css'; 

function ProjectList() {
    const [projects, setProjects] = useState([]);
    const [isLoading, setIsLoading] = useState(true); 

    useEffect(() => {
        //fetch data from api/projects in json format
        const apiUrl = 'https://assignment-1-portfolio-admin-3.onrender.com/api/projects';

        fetch(apiUrl)
            .then(response => response.json())
            .then(data => {
                setProjects(data);
                setIsLoading(false); 
            });
    }, []); 


    //put in loading effect
    if (isLoading) {
        return <div>Loading projects...</div>;
    }

    return (
        <section className="projectListSection">
            <h2>My Projects</h2>
            <div className="projectGrid">
                {projects.map(project => (
                    <ProjectCard key={project._id} project={project} />
                ))}
            </div>
        </section>
    );
}

export default ProjectList;