import React from 'react';
import useScrollAnimation from '../hooks/useScrollAnimation';
import '../styles/Education.css';
import '../styles/ScrollAnimations.css';

const Education = ({ educationData }) => {
  const [titleRef, titleVisible] = useScrollAnimation({ threshold: 0.3 });
  const [timelineRef, timelineVisible] = useScrollAnimation({ threshold: 0.1 });

  return (
    <section id="education" className="education">
      <div className="container">
        <h2 
          ref={titleRef}
          className={`section-title slide-up ${titleVisible ? 'visible' : ''}`}
        >
          Education
        </h2>
        <div ref={timelineRef} className="education-timeline">
          {educationData.map((edu, index) => (
            <div 
              key={index} 
              className={`education-item slide-left ${timelineVisible ? 'visible' : ''} stagger-${Math.min(index + 1, 6)}`}
            >
              <div className="education-icon">🎓</div>
              <div className="education-content">
                <h3>{edu.degree}</h3>
                <h4>{edu.college}</h4>
                <div className="education-meta">
                  <span className="education-year">📅 {edu.year}</span>
                  <span className="education-grade">📊 {edu.percentage}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
