import React, { useState, useEffect } from 'react';
import '../styles/Hero.css';
import '../styles/ScrollAnimations.css';

const Hero = ({ personalData }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className={`hero-title slide-up ${isLoaded ? 'visible' : ''}`}>
              Hi, I'm <span className="highlight">{personalData.name}</span>
            </h1>
            <h2 className={`hero-subtitle slide-up ${isLoaded ? 'visible' : ''} stagger-1`}>
              {personalData.title}
            </h2>
            <p className={`hero-bio fade-in ${isLoaded ? 'visible' : ''} stagger-2`}>
              {personalData.bio}
            </p>
            <div className={`hero-buttons scale-up ${isLoaded ? 'visible' : ''} stagger-3`}>
              <button className="btn btn-primary" onClick={scrollToContact}>
                Get In Touch
              </button>
              <a 
                href={personalData.github || '#'} 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                View GitHub
              </a>
            </div>
          </div>
          <div className="hero-image">
            <div className={`image-wrapper zoom-in ${isLoaded ? 'visible' : ''} stagger-2`}>
              <img src={personalData.image} alt={personalData.name} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
