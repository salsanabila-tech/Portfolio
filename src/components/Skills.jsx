import { useState, useEffect, useRef } from 'react';
import FadeIn from './animations/FadeIn';
import SlideIn from './animations/SlideIn';
import DotField from './backgrounds/DotField';

function Skills() {
  const skills = [
    { 
      name: 'React', 
      category: 'Frontend Development', 
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="3" />
          <path d="M12 1a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
          <path d="M2 12h20" />
        </svg>
      )
    },
    { 
      name: 'Laravel', 
      category: 'Backend Development', 
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M4 7s3-2 6.5-2 6.5 2 6.5 2 3 2 6.5 2" />
          <path d="M4 17s3-2 6.5-2 6.5 2 6.5 2 3 2 6.5 2" />
          <path d="M4 12s3-2 6.5-2 6.5 2 6.5 2 3 2 6.5 2" />
        </svg>
      )
    },
    { 
      name: 'MySQL', 
      category: 'Database Management', 
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <ellipse cx="12" cy="5" rx="9" ry="3" />
          <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
          <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
        </svg>
      )
    },
    { 
      name: 'Python', 
      category: 'Data Processing & Analysis', 
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 2L2 7l10 5 10-5-10-5z" />
          <path d="M2 17l10 5 10-5M2 12l10 5 10-5" />
        </svg>
      )
    },
    { 
      name: 'Data Mining', 
      category: 'Classification & Prediction (Naive Bayes, Decision Tree)', 
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21.21 15.89A10 10 0 1 1 8 2.83" />
          <path d="M22 12A10 10 0 0 0 12 2v10z" />
        </svg>
      )
    },
    { 
      name: 'Node.js', 
      category: 'API & Backend Logic', 
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
          <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
          <line x1="12" y1="22.08" x2="12" y2="12" />
        </svg>
      )
    }
  ];

  return (
    <section className="skills" id="skills" style={{ position: 'relative' }}>
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', opacity: 0.7, pointerEvents: 'none' }}>
        <DotField
          dotRadius={1.5}
          dotSpacing={14}
          bulgeStrength={67}
          glowRadius={0}
          sparkle={true}
          waveAmplitude={0}
          gradientFrom="rgba(170, 59, 255, 0.35)"
          gradientTo="rgba(192, 132, 252, 0.25)"
          glowColor="transparent"
        />
      </div>
      
      <div style={{ position: 'relative', zIndex: 1 }}>
        <FadeIn>
          <div className="section-header">
            <span className="section-label">My expertise</span>
            <h2 className="section-title">Skills & Technologies</h2>
          </div>
        </FadeIn>
        
        <div className="skills-grid">
          {skills.map((skill, index) => (
            <SlideIn 
              key={index} 
              delay={index * 100}
              direction={index % 2 === 0 ? 'left' : 'right'}
            >
              <SkillCardSimple skill={skill} />
            </SlideIn>
          ))}
        </div>
        
        <FadeIn delay={600}>
          <div className="skills-summary">
            <p>Continuously learning and expanding my skill set to stay current with industry trends</p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

function SkillCardSimple({ skill }) {
  return (
    <div className="skill-card-simple">
      <div className="skill-header">
        <span className="skill-icon">{skill.icon}</span>
        <div className="skill-info">
          <h3 className="skill-name">{skill.name}</h3>
          <span className="skill-category">{skill.category}</span>
        </div>
      </div>
    </div>
  );
}

export default Skills;
