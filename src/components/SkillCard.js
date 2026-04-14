import React from 'react';
import '../styles/SkillCard.css';
import '../styles/ScrollAnimations.css';

const SkillCard = ({ category, skills, index, isVisible }) => {
  const getIconForCategory = (category) => {
    const icons = {
      'Frontend': '🎨',
      'Backend': '⚙️',
      'Tools & Technologies': '🛠️',
      'Soft Skills': '🤝'
    };
    return icons[category] || '💻';
  };

  const staggerClass = `stagger-${Math.min(index + 1, 6)}`;

  return (
    <div className={`skill-card bounce-in ${isVisible ? 'visible' : ''} ${staggerClass}`}>
      <div className="skill-card-header">
        <span className="skill-icon">{getIconForCategory(category)}</span>
        <h3>{category}</h3>
      </div>
      <div className="skill-list">
        {skills.map((skill, skillIndex) => (
          <span key={skillIndex} className="skill-tag">
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
};

export default SkillCard;
