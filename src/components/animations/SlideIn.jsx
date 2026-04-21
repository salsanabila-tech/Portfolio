import { useEffect, useRef, useState } from 'react';

function SlideIn({ children, delay = 0, direction = 'left', className = '' }) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            setIsVisible(true);
          }, delay);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [delay]);

  const directions = {
    left: 'translateX(-100px)',
    right: 'translateX(100px)',
    up: 'translateY(100px)',
    down: 'translateY(-100px)'
  };

  return (
    <div
      ref={ref}
      className={`slide-in-element ${className}`}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translate(0)' : directions[direction],
        transition: 'opacity 0.7s ease, transform 0.7s cubic-bezier(0.16, 1, 0.3, 1)'
      }}
    >
      {children}
    </div>
  );
}

export default SlideIn;
