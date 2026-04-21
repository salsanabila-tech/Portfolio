import { useEffect, useRef } from 'react';

function BackgroundStudio({
  width = '1000px',
  height = '1000px',
  position = 'relative',
  mouseForce = 20,
  cursorSize = 100,
  isViscous = true,
  viscous = 30,
  colors = ["#6227FF", "#FF27FF", "#B407CF"],
  autoDemo = false,
  autoSpeed = 0.5,
  autoIntensity = 2.2,
  isBounce = false,
  resolution = 0.5
}) {
  const canvasRef = useRef(null);
  const animationRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const targetRef = useRef({ x: 0, y: 0 });
  const velocityRef = useRef({ x: 0, y: 0 });
  const timeRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    
    // Set canvas size based on resolution
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr * resolution;
    canvas.height = rect.height * dpr * resolution;
    ctx.scale(dpr * resolution, dpr * resolution);

    // Parse colors
    const colorArray = colors.map(color => {
      const hex = color.replace('#', '');
      return {
        r: parseInt(hex.substr(0, 2), 16),
        g: parseInt(hex.substr(2, 2), 16),
        b: parseInt(hex.substr(4, 2), 16)
      };
    });

    // Create gradient blobs
    const blobs = colorArray.map((color, index) => ({
      x: Math.random() * rect.width,
      y: Math.random() * rect.height,
      vx: (Math.random() - 0.5) * 2,
      vy: (Math.random() - 0.5) * 2,
      radius: 150 + Math.random() * 100,
      color: color
    }));

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      targetRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      };
    };

    const animate = () => {
      timeRef.current += 0.01;

      // Smooth mouse following with viscosity
      if (isViscous) {
        mouseRef.current.x += (targetRef.current.x - mouseRef.current.x) / viscous;
        mouseRef.current.y += (targetRef.current.y - mouseRef.current.y) / viscous;
      } else {
        mouseRef.current = { ...targetRef.current };
      }

      // Clear canvas
      ctx.clearRect(0, 0, rect.width, rect.height);

      // Auto demo mode
      if (autoDemo) {
        const autoX = rect.width / 2 + Math.sin(timeRef.current * autoSpeed) * rect.width * 0.3;
        const autoY = rect.height / 2 + Math.cos(timeRef.current * autoSpeed * 0.8) * rect.height * 0.3;
        targetRef.current = { x: autoX, y: autoY };
      }

      // Update and draw blobs
      blobs.forEach((blob, index) => {
        // Auto movement
        if (autoDemo) {
          blob.x += Math.sin(timeRef.current * autoSpeed + index) * autoIntensity;
          blob.y += Math.cos(timeRef.current * autoSpeed * 0.7 + index) * autoIntensity;
        }

        // Mouse interaction
        const dx = mouseRef.current.x - blob.x;
        const dy = mouseRef.current.y - blob.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < cursorSize + blob.radius) {
          const force = (cursorSize + blob.radius - distance) / (cursorSize + blob.radius);
          blob.vx += (dx / distance) * force * mouseForce * 0.1;
          blob.vy += (dy / distance) * force * mouseForce * 0.1;
        }

        // Update position
        blob.x += blob.vx;
        blob.y += blob.vy;

        // Bounce or wrap
        if (isBounce) {
          if (blob.x < 0 || blob.x > rect.width) blob.vx *= -0.8;
          if (blob.y < 0 || blob.y > rect.height) blob.vy *= -0.8;
          blob.x = Math.max(0, Math.min(rect.width, blob.x));
          blob.y = Math.max(0, Math.min(rect.height, blob.y));
        } else {
          if (blob.x < -blob.radius) blob.x = rect.width + blob.radius;
          if (blob.x > rect.width + blob.radius) blob.x = -blob.radius;
          if (blob.y < -blob.radius) blob.y = rect.height + blob.radius;
          if (blob.y > rect.height + blob.radius) blob.y = -blob.radius;
        }

        // Apply friction
        blob.vx *= 0.95;
        blob.vy *= 0.95;

        // Draw blob
        const gradient = ctx.createRadialGradient(
          blob.x, blob.y, 0,
          blob.x, blob.y, blob.radius
        );
        gradient.addColorStop(0, `rgba(${blob.color.r}, ${blob.color.g}, ${blob.color.b}, 0.8)`);
        gradient.addColorStop(0.5, `rgba(${blob.color.r}, ${blob.color.g}, ${blob.color.b}, 0.4)`);
        gradient.addColorStop(1, `rgba(${blob.color.r}, ${blob.color.g}, ${blob.color.b}, 0)`);

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(blob.x, blob.y, blob.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      // Apply blur effect
      ctx.filter = 'blur(40px)';
      ctx.drawImage(canvas, 0, 0);
      ctx.filter = 'none';

      animationRef.current = requestAnimationFrame(animate);
    };

    canvas.addEventListener('mousemove', handleMouseMove);
    animate();

    return () => {
      canvas.removeEventListener('mousemove', handleMouseMove);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [width, height, mouseForce, cursorSize, isViscous, viscous, colors, autoDemo, autoSpeed, autoIntensity, isBounce, resolution]);

  return (
    <div style={{ width, height, position, overflow: 'hidden' }}>
      <canvas
        ref={canvasRef}
        style={{
          width: '100%',
          height: '100%',
          display: 'block'
        }}
      />
    </div>
  );
}

export default BackgroundStudio;
