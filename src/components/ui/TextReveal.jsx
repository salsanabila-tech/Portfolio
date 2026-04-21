import { useEffect, useRef, useState } from 'react';

function TextReveal({ text, className = '' }) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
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
  }, []);

  return (
    <div ref={ref} className={`text-reveal ${className}`}>
      {text.split('').map((char, index) => (
        <span
          key={index}
          className="text-reveal-char"
          style={{
            animationDelay: isVisible ? `${index * 0.03}s` : '0s',
            opacity: isVisible ? 1 : 0
          }}
        >
          {char === ' ' ? '\u00A0' : char}
        </span>
      ))}
    </div>
  );
}

export default TextReveal;
