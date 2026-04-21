import FadeIn from '../animations/FadeIn';
import ScaleIn from '../animations/ScaleIn';

function BentoGrid() {
  const features = [
    {
      title: 'Data-Driven Approach',
      description: 'I build applications based on logic and data, not just assumptions.',
      icon: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
      ),
      span: 'col-span-2',
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      title: 'Functional & Real Solutions',
      description: 'I focus on creating products that are actually usable, not just visually appealing.',
      icon: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
          <line x1="8" y1="21" x2="16" y2="21" />
          <line x1="12" y1="17" x2="12" y2="21" />
        </svg>
      ),
      span: 'col-span-1',
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'Engaging User Experience',
      description: 'I design interfaces that are clean, interactive, and easy to use.',
      icon: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <polyline points="21 15 16 10 5 21" />
        </svg>
      ),
      span: 'col-span-1',
      gradient: 'from-green-500 to-emerald-500'
    },
    {
      title: 'Fullstack Understanding',
      description: 'I connect frontend, backend, and data to build complete applications.',
      icon: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 2L2 7l10 5 10-5-10-5z" />
          <path d="M2 17l10 5 10-5M2 12l10 5 10-5" />
        </svg>
      ),
      span: 'col-span-1',
      gradient: 'from-orange-500 to-red-500'
    },
    {
      title: 'Continuous Improvement',
      description: 'Always learning, adapting, and improving with every project I build.',
      icon: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 2L2 7l10 5 10-5-10-5z" />
          <path d="M2 17l10 5 10-5M2 12l10 5 10-5" />
        </svg>
      ),
      span: 'col-span-2',
      gradient: 'from-indigo-500 to-purple-500'
    }
  ];

  return (
    <section className="bento-section">
      <FadeIn>
        <div className="section-header">
          <span className="section-label">Why work with me</span>
          <h2 className="section-title">What I Bring to the Table</h2>
        </div>
      </FadeIn>

      <div className="bento-grid">
        {features.map((feature, index) => (
          <ScaleIn key={index} delay={index * 100}>
            <div className={`bento-card ${feature.span}`}>
              <div className={`bento-gradient bg-gradient-to-br ${feature.gradient}`}></div>
              <div className="bento-content">
                <span className="bento-icon">{feature.icon}</span>
                <h3 className="bento-title">{feature.title}</h3>
                <p className="bento-description">{feature.description}</p>
              </div>
            </div>
          </ScaleIn>
        ))}
      </div>
    </section>
  );
}

export default BentoGrid;
