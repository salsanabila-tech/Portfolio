import { useState } from 'react';

function FloatingDock() {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const dockItems = [
    { icon: '🏠', label: 'Home', href: '#' },
    { icon: '👤', label: 'About', href: '#about' },
    { icon: '💼', label: 'Projects', href: '#projects' },
    { icon: '📧', label: 'Contact', href: '#contact' }
  ];

  const handleClick = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="floating-dock">
      <div className="floating-dock-container">
        {dockItems.map((item, index) => (
          <button
            key={index}
            className="floating-dock-item"
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
            onClick={() => handleClick(item.href)}
            style={{
              transform: hoveredIndex === index 
                ? 'translateY(-12px) scale(1.2)' 
                : hoveredIndex !== null && Math.abs(hoveredIndex - index) === 1
                ? 'translateY(-6px) scale(1.1)'
                : 'translateY(0) scale(1)'
            }}
          >
            <span className="floating-dock-icon">{item.icon}</span>
            {hoveredIndex === index && (
              <span className="floating-dock-label">{item.label}</span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

export default FloatingDock;
