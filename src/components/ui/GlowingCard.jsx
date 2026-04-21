import { useState } from 'react';

function GlowingCard({ children, className = '' }) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
  };

  return (
    <div 
      className={`glowing-card ${className}`}
      onMouseMove={handleMouseMove}
    >
      <div 
        className="glowing-card-glow"
        style={{
          background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(170, 59, 255, 0.15), transparent 40%)`
        }}
      />
      <div className="glowing-card-content">
        {children}
      </div>
    </div>
  );
}

export default GlowingCard;
