import FadeIn from '../animations/FadeIn';

function StatsSection() {
  const projectTypes = [
    { 
      title: 'Projects I\'ve Built',
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
          <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
        </svg>
      )
    },
    { 
      title: 'Web & Mobile Apps',
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
          <line x1="8" y1="21" x2="16" y2="21" />
          <line x1="12" y1="17" x2="12" y2="21" />
        </svg>
      )
    },
    { 
      title: 'Fullstack Development',
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 2L2 7l10 5 10-5-10-5z" />
          <path d="M2 17l10 5 10-5M2 12l10 5 10-5" />
        </svg>
      )
    },
    { 
      title: 'Data-Based Solutions',
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="18" y1="20" x2="18" y2="10" />
          <line x1="12" y1="20" x2="12" y2="4" />
          <line x1="6" y1="20" x2="6" y2="14" />
        </svg>
      )
    }
  ];

  return (
    <section className="stats-section">
      <div className="stats-grid">
        {projectTypes.map((type, index) => (
          <FadeIn key={index} delay={index * 100} direction="up">
            <div className="stat-card">
              <div className="stat-icon" style={{ fontSize: '48px', marginBottom: '16px', color: 'var(--accent)' }}>
                {type.icon}
              </div>
              <div className="stat-label" style={{ fontSize: '18px', fontWeight: '600' }}>{type.title}</div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

export default StatsSection;
