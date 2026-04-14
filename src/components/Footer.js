import React from 'react';
import useScrollAnimation from '../hooks/useScrollAnimation';
import '../styles/Footer.css';
import '../styles/ScrollAnimations.css';

const Footer = ({ personalData, contactData }) => {
  const currentYear = new Date().getFullYear();
  const [footerRef, footerVisible] = useScrollAnimation({ threshold: 0.2 });

  const socialLinks = [
    { name: 'GitHub', url: contactData.github, icon: 'github' },
    { name: 'LinkedIn', url: contactData.linkedin, icon: 'linkedin' },
    { name: 'Twitter', url: contactData.twitter, icon: 'twitter' }
  ];

  return (
    <footer ref={footerRef} className="footer">
      <div className="footer-container">
        <div className={`footer-content slide-up ${footerVisible ? 'visible' : ''}`}>
          <div className="footer-brand">
            <h3>{personalData.name}</h3>
            <p>{personalData.title}</p>
          </div>
          
          <div className="footer-social">
            {socialLinks.map((social, index) => (
              social.url && (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  aria-label={social.name}
                >
                  {social.name}
                </a>
              )
            ))}
          </div>
        </div>
        
        <div className={`footer-bottom fade-in ${footerVisible ? 'visible' : ''} stagger-1`}>
          <p>&copy; {currentYear} {personalData.name}. All rights reserved.</p>
          <p>Built with React ⚛️</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
