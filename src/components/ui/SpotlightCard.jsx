import { useState, useRef } from 'react';

function SpotlightCard({ children, className = '' }) {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    setPosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
  };

  const handleMouseEnter = () => {
    setOpacity(1);
  };

  const handleMouseLeave = () => {
    setOpacity(0);
  };

  return (
    <div
      ref={cardRef}
      className={`spotlight-card ${className}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className="spotlight-card-spotlight"
        style={{
          background: `radial-gradient(circle 200px at ${position.x}px ${position.y}px, rgba(170, 59, 255, 0.2), transparent)`,
          opacity: opacity
        }}
      />
      <div className="spotlight-card-content">
        {children}
      </div>
    </div>
  );
}

export default SpotlightCard;
