import { useState, useEffect, useRef } from 'react';

function AnimatedText({ children, delay = 0, className = '' }) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, delay);

    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <span 
      ref={ref}
      className={`animated-text-fade ${isVisible ? 'visible' : ''} ${className}`}
    >
      {children}
    </span>
  );
}

export default AnimatedText;
