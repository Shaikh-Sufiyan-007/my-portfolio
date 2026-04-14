import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Education from './components/Education';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ThemeToggle from './components/ThemeToggle';
import portfolioData from './data/portfolio.json';
import './App.css';

function App() {
  return (
    <div className="App">
      <Navbar personalData={portfolioData.personal} />
      <Hero personalData={{ ...portfolioData.personal, github: portfolioData.contact.github }} />
      <About aboutData={portfolioData.about} personalData={portfolioData.personal} />
      <Skills skillsData={portfolioData.skills} />
      <Education educationData={portfolioData.education} />
      <Projects projectsData={portfolioData.projects} />
      <Contact contactData={portfolioData.contact} />
      <Footer personalData={portfolioData.personal} contactData={portfolioData.contact} />
      <ThemeToggle />
    </div>
  );
}

export default App;
