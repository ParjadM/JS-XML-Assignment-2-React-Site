import React from 'react';
import './ProjectCard.css';
import projectImage from '../assets/CodeQuest.jpg'; 


//this is the project cards
function ProjectCard({ project }) {
    return (
        <div className="card">
            {/* there was no images so i use default image for all projects */}
            <img src={projectImage} alt={project.title} style={{ width: "100%" }} />
            <div className="container">
                <h4><b>{project.title}</b></h4>
                <p>{project.description}</p>
                <p><strong>Built with:</strong> {project.technology}</p>
                {/* added this line but the there was no url in assignment 1, so it'll go back to portfolio page */}
                <a href={project.url || "#"} className="projectLink" target="_blank" rel="noopener noreferrer">View Project</a>
            </div>
        </div>
    );
}

export default ProjectCard;