import React from 'react';
import ProjectCard from './ProjectCard';
import useScrollAnimation from '../hooks/useScrollAnimation';
import '../styles/Projects.css';
import '../styles/ScrollAnimations.css';

const Projects = ({ projectsData }) => {
  const [titleRef, titleVisible] = useScrollAnimation({ threshold: 0.3 });
  const [subtitleRef, subtitleVisible] = useScrollAnimation({ threshold: 0.3 });
  const [gridRef, gridVisible] = useScrollAnimation({ threshold: 0.1 });

  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2 
          ref={titleRef}
          className={`section-title slide-up ${titleVisible ? 'visible' : ''}`}
        >
          Featured Projects
        </h2>
        <p 
          ref={subtitleRef}
          className={`section-subtitle fade-in ${subtitleVisible ? 'visible' : ''}`}
        >
          Here are some of my recent projects that showcase my skills and experience
        </p>
        <div ref={gridRef} className="projects-grid">
          {projectsData.map((project, index) => (
            <ProjectCard 
              key={project.id} 
              project={project}
              index={index}
              isVisible={gridVisible}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
