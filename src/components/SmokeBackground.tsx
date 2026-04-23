import { useEffect, useRef } from 'react';

export default function SmokeBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const particles: HTMLDivElement[] = [];
    const particleCount = 15;

    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div');
      particle.className = 'smoke-particle absolute rounded-full pointer-events-none';
      particle.style.width = `${Math.random() * 300 + 100}px`;
      particle.style.height = particle.style.width;
      particle.style.left = `${Math.random() * 100}%`;
      particle.style.bottom = '-20%';
      particle.style.background = `radial-gradient(circle, rgba(193, 18, 31, ${Math.random() * 0.15 + 0.05}) 0%, transparent 70%)`;
      particle.style.animationDelay = `${Math.random() * 15}s`;
      particle.style.animationDuration = `${Math.random() * 10 + 15}s`;
      container.appendChild(particle);
      particles.push(particle);
    }

    return () => {
      particles.forEach(p => p.remove());
    };
  }, []);

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 overflow-hidden pointer-events-none z-0"
      style={{
        background: 'radial-gradient(ellipse at bottom, rgba(193, 18, 31, 0.1) 0%, transparent 50%)'
      }}
    />
  );
}
