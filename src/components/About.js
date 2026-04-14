import React from 'react';
import useScrollAnimation from '../hooks/useScrollAnimation';
import '../styles/About.css';
import '../styles/ScrollAnimations.css';

const About = ({ aboutData, personalData }) => {
  const [titleRef, titleVisible] = useScrollAnimation({ threshold: 0.3 });
  const [textRef, textVisible] = useScrollAnimation({ threshold: 0.2 });
  const [detailsRef, detailsVisible] = useScrollAnimation({ threshold: 0.2 });
  const [highlightsRef, highlightsVisible] = useScrollAnimation({ threshold: 0.2 });

  return (
    <section id="about" className="about">
      <div className="container">
        <h2 
          ref={titleRef}
          className={`section-title slide-up ${titleVisible ? 'visible' : ''}`}
        >
          About Me
        </h2>
        <div className="about-content">
          <div className="about-text">
            <p 
              ref={textRef}
              className={`about-description slide-left ${textVisible ? 'visible' : ''}`}
            >
              {aboutData.description}
            </p>
            <div 
              ref={detailsRef}
              className="about-details"
            >
              <div className={`detail-item card-entrance ${detailsVisible ? 'visible' : ''} stagger-1`}>
                <span className="detail-icon">📍</span>
                <div>
                  <h4>Location</h4>
                  <p>{personalData.location}</p>
                </div>
              </div>
              <div className={`detail-item card-entrance ${detailsVisible ? 'visible' : ''} stagger-2`}>
                <span className="detail-icon">💼</span>
                <div>
                  <h4>Experience</h4>
                  <p>{personalData.experience}</p>
                </div>
              </div>
            </div>
          </div>
          <div 
            ref={highlightsRef}
            className={`about-highlights scale-up ${highlightsVisible ? 'visible' : ''}`}
          >
            <h3>Highlights</h3>
            <ul>
              {aboutData.highlights.map((highlight, index) => (
                <li 
                  key={index}
                  className={`list-item-reveal ${highlightsVisible ? 'visible' : ''} stagger-${Math.min(index + 1, 6)}`}
                >
                  <span className="checkmark">✓</span>
                  {highlight}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
