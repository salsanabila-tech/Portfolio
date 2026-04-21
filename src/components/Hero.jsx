import { useState, useEffect } from 'react';
import TypeWriter from './animations/TypeWriter';
import TextPressure from './animations/TextPressure';
import ShinyButton from './ui/ShinyButton';
import Plasma from './backgrounds/Plasma';

function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const roles = [
    'Frontend Developer',
    'Data Enthusiast',
    'Creative Problem Solver',
    'Always Leveling Up'
  ];

  return (
    <section className={`hero ${isVisible ? 'fade-in' : ''}`}>
      <div className="background-studio-wrapper">
        <Plasma
          color="#835da7"
          speed={1.0}
          direction="forward"
          scale={1.0}
          opacity={1.0}
          mouseInteractive={false}
        />
      </div>
      
      <div className="hero-content">
        <div style={{ height: '180px', marginBottom: '1rem' }}>
          <TextPressure
            text="HELLO!"
            flex={true}
            alpha={false}
            stroke={false}
            width={true}
            weight={true}
            italic={true}
            textColor="#ffffff"
            minFontSize={48}
          />
        </div>
        <h1 className="hero-title" style={{ marginTop: '0' }}>
          I'm <span className="gradient-text">Salsa Nabila</span>
        </h1>
        
        <p className="hero-role">
          <TypeWriter texts={roles} speed={100} deleteSpeed={50} pauseTime={2000} />
        </p>
        
        <p className="hero-description">
          I don't just build websites, I craft digital experiences that actually make sense. 
          Blending creativity with logic and data, I turn ideas into solutions that are both elegant and functional. 
          Still growing, still exploring, but always aiming higher.
        </p>
        
        <div className="hero-actions">
            <ShinyButton onClick={scrollToProjects}>
              <span>View My Projects</span>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" style={{ marginLeft: '8px' }}>
                <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </ShinyButton>
            
            <button className="btn btn-secondary" onClick={scrollToContact}>
              Get In Touch
            </button>
          </div>
      </div>
      
      <div className="scroll-indicator">
        <span className="scroll-indicator-text">Scroll Down</span>
        <div className="scroll-indicator-arrow"></div>
      </div>
    </section>
  );
}

export default Hero;
