import FadeIn from './animations/FadeIn';
import ScaleIn from './animations/ScaleIn';
import DotField from './backgrounds/DotField';
import TiltedCard from './ui/TiltedCard';
import ScrollReveal from './animations/ScrollReveal';
import profilePhoto from '../assets/foto_aku.png';

function About() {
  const interests = [
    { 
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      ), 
      label: 'Frontend Development', 
      color: '#aa3bff' 
    },
    { 
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="18" y1="20" x2="18" y2="10" />
          <line x1="12" y1="20" x2="12" y2="4" />
          <line x1="6" y1="20" x2="6" y2="14" />
        </svg>
      ), 
      label: 'Data-Driven Applications', 
      color: '#aa3bff' 
    },
    { 
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 2a10 10 0 1 0 10 10H12V2z" />
          <path d="M12 12v10a10 10 0 0 0 10-10H12z" />
        </svg>
      ), 
      label: 'Creative Problem Solving', 
      color: '#aa3bff' 
    }
  ];

  return (
    <section className="about" id="about" style={{ position: 'relative' }}>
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
            <span className="section-label">Get to know me</span>
            <h2 className="section-title">About Me</h2>
          </div>
        </FadeIn>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          gap: '4rem', 
          alignItems: 'center',
          maxWidth: '1200px',
          margin: '0 auto',
          marginBottom: '3rem'
        }}>
          <div>
            <ScrollReveal
              baseOpacity={0.2}
              enableBlur={true}
              baseRotation={3}
              blurStrength={8}
              textClassName="about-scroll-text"
            >
              I'm a developer who enjoys turning ideas into real, working products. I focus on frontend development, but I don't stop at design, I make sure everything actually works, from logic to data. I've built various projects, from web applications to mobile apps, using technologies like React, Laravel, and Python for data processing. I like creating things that are not only visually engaging, but also useful and meaningful. Still learning, still improving, and always aiming to build something better than before.
            </ScrollReveal>
          </div>
          
          <ScaleIn delay={300}>
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <TiltedCard
                imageSrc={profilePhoto}
                altText="Salsa Nabila"
                captionText="Salsa Nabila - Frontend Developer"
                containerHeight="350px"
                containerWidth="280px"
                imageHeight="350px"
                imageWidth="280px"
                rotateAmplitude={12}
                scaleOnHover={1.1}
                showMobileWarning={false}
                showTooltip={true}
              />
            </div>
          </ScaleIn>
        </div>
        
        <div className="about-content">
          
          <div className="interests-grid">
            {interests.map((interest, index) => (
              <ScaleIn key={index} delay={300 + index * 100}>
                <div className="interest-card" style={{ '--accent-color': interest.color }}>
                  <span className="interest-icon">{interest.icon}</span>
                  <span className="interest-label">{interest.label}</span>
                </div>
              </ScaleIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
