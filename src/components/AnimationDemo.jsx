import AnimatedText from './animations/AnimatedText';

function AnimationDemo() {
  const animations = [
    { type: 'wave', label: 'Wave Animation', delay: 0 },
    { type: 'bounce', label: 'Bounce Animation', delay: 0 },
    { type: 'glitch', label: 'Glitch Animation', delay: 0 },
    { type: 'gradient', label: 'Gradient Animation', delay: 0 },
    { type: 'flip', label: 'Flip Animation', delay: 0 },
    { type: 'slide', label: 'Slide Animation', delay: 0 }
  ];

  return (
    <section className="animation-demo" style={{ padding: '80px 24px', background: 'var(--bg)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '60px', fontSize: '42px' }}>
          Text Animation Showcase
        </h2>
        
        <div style={{ display: 'grid', gap: '40px' }}>
          {animations.map((anim, index) => (
            <div 
              key={index}
              style={{
                padding: '40px',
                background: 'var(--code-bg)',
                borderRadius: '16px',
                border: '1px solid var(--border)'
              }}
            >
              <p style={{ 
                fontSize: '14px', 
                color: 'var(--text)', 
                marginBottom: '16px',
                textTransform: 'uppercase',
                letterSpacing: '1px'
              }}>
                {anim.label}
              </p>
              <h3 style={{ 
                fontSize: '32px', 
                margin: 0,
                color: 'var(--text-h)'
              }}>
                <AnimatedText 
                  text="Hi, I'm Salsa Nabila" 
                  type={anim.type}
                  delay={anim.delay}
                />
              </h3>
            </div>
          ))}
        </div>

        <div style={{ 
          marginTop: '60px', 
          padding: '40px',
          background: 'linear-gradient(135deg, rgba(170, 59, 255, 0.1) 0%, rgba(192, 132, 252, 0.1) 100%)',
          borderRadius: '16px',
          textAlign: 'center'
        }}>
          <h3 style={{ fontSize: '28px', marginBottom: '20px' }}>
            Current Hero Animation
          </h3>
          <h1 style={{ fontSize: '48px', margin: 0 }}>
            <AnimatedText text="Hi, I'm " type="wave" delay={300} />
            <span className="gradient-text">
              <AnimatedText text="Salsa Nabila" type="bounce" delay={800} />
            </span>
          </h1>
        </div>
      </div>
    </section>
  );
}

export default AnimationDemo;
