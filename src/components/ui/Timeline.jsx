import FadeIn from '../animations/FadeIn';
import SlideIn from '../animations/SlideIn';
import DotField from '../backgrounds/DotField';

function Timeline() {
  const experiences = [
    {
      year: '2026',
      title: 'Mobile Developer Intern & Fullstack Application Development',
      company: 'S2 Program Office (UNPAM)',
      description: 'Worked as a Mobile Developer Intern at the S2 Program Office (UNPAM), developing a campus violation reporting mobile application used by students. Built the app using React Native and integrated it with backend systems to create a functional, real-world solution. Also developed SIPADU as a web & mobile application with fullstack implementation.',
      icon: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
          <line x1="12" y1="18" x2="12.01" y2="18" />
        </svg>
      )
    },
    {
      year: '2025',
      title: 'Starting Serious Development & Data Exploration',
      company: 'Self-Learning & Projects',
      description: 'Began coding seriously and developed several projects including an inventory system and data mining applications. Applied algorithms such as Naive Bayes and Decision Tree using Python, while also learning backend development and database management.',
      icon: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
          <line x1="8" y1="21" x2="16" y2="21" />
          <line x1="12" y1="17" x2="12" y2="21" />
        </svg>
      )
    },
    {
      year: '2024',
      title: 'Exploring Web Development Fundamentals',
      company: 'Learning Journey',
      description: 'Started learning programming and basic web development by building simple websites. Gained foundational knowledge in coding, logic, and problem solving.',
      icon: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
      )
    }
  ];

  return (
    <section className="timeline-section" id="experience" style={{ position: 'relative' }}>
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
            <span className="section-label">My journey</span>
            <h2 className="section-title">Experience & Education</h2>
          </div>
        </FadeIn>

        <div className="timeline">
          {experiences.map((exp, index) => (
            <SlideIn 
              key={index} 
              delay={index * 150}
              direction={index % 2 === 0 ? 'left' : 'right'}
            >
              <div className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}>
                <div className="timeline-content">
                  <div className="timeline-icon">{exp.icon}</div>
                  <div className="timeline-year">{exp.year}</div>
                  <h3 className="timeline-title">{exp.title}</h3>
                  <p className="timeline-company">{exp.company}</p>
                  <p className="timeline-description">{exp.description}</p>
                </div>
                <div className="timeline-dot"></div>
              </div>
            </SlideIn>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Timeline;
