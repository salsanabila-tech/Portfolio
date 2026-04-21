import FadeIn from './animations/FadeIn';
import ScaleIn from './animations/ScaleIn';
import DotField from './backgrounds/DotField';

function Projects() {
  const projects = [
    {
      id: 1,
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
          <line x1="8" y1="21" x2="16" y2="21" />
          <line x1="12" y1="17" x2="12" y2="21" />
        </svg>
      ),
      title: 'SPK Smartphone Recommendation System',
      description: 'Web-based decision support system using the SAW method to help users choose the best smartphone based on multiple criteria. Built with React, Laravel, and MySQL, featuring full CRUD functionality and data processing logic.',
      technologies: ['React', 'Laravel', 'MySQL', 'SAW Method'],
      demo_url: null,
      github_url: null
    },
    {
      id: 2,
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <polyline points="9 22 9 12 15 12 15 22" />
        </svg>
      ),
      title: 'SIPADU – Student Complaint System',
      description: 'A fullstack web & mobile application designed to manage student violation reports and responses. Developed using React, React Native, Node.js, and MySQL with role-based access (admin, student) and real-time interaction.',
      technologies: ['React', 'React Native', 'Node.js', 'MySQL'],
      demo_url: null,
      github_url: null
    },
    {
      id: 3,
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="18" y1="20" x2="18" y2="10" />
          <line x1="12" y1="20" x2="12" y2="4" />
          <line x1="6" y1="20" x2="6" y2="14" />
        </svg>
      ),
      title: 'Data Mining Classification Project',
      description: 'Data analysis project applying Naive Bayes and Decision Tree algorithms to classify real-world datasets. Built using Python with focus on prediction accuracy and data preprocessing.',
      technologies: ['Python', 'Naive Bayes', 'Decision Tree', 'Data Mining'],
      demo_url: null,
      github_url: null
    }
  ];

  return (
    <section className="projects" id="projects" style={{ position: 'relative' }}>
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
            <span className="section-label">My work</span>
            <h2 className="section-title">Featured Projects</h2>
          </div>
        </FadeIn>
        
        <div className="projects-grid">
          {projects.map((project, index) => (
            <ScaleIn key={project.id} delay={index * 150}>
              <div className="project-card">
                <div className="project-content">
                  <div className="project-icon" style={{ 
                    fontSize: '48px', 
                    marginBottom: '16px',
                    color: 'var(--accent)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    {project.icon}
                  </div>
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  
                  {project.technologies && (
                    <div className="project-tags">
                      {project.technologies.map((tech, i) => (
                        <span key={i} className="project-tag">{tech}</span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </ScaleIn>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
