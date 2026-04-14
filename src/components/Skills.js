import React from 'react';
import SkillCard from './SkillCard';
import useScrollAnimation from '../hooks/useScrollAnimation';
import '../styles/Skills.css';
import '../styles/ScrollAnimations.css';

const Skills = ({ skillsData }) => {
  const [titleRef, titleVisible] = useScrollAnimation({ threshold: 0.3 });
  const [gridRef, gridVisible] = useScrollAnimation({ threshold: 0.1 });

  return (
    <section id="skills" className="skills">
      <div className="container">
        <h2 
          ref={titleRef}
          className={`section-title slide-up ${titleVisible ? 'visible' : ''}`}
        >
          Skills & Technologies
        </h2>
        <div ref={gridRef} className="skills-grid">
          {Object.entries(skillsData).map(([category, skills], index) => (
            <SkillCard 
              key={category} 
              category={category} 
              skills={skills}
              index={index}
              isVisible={gridVisible}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
