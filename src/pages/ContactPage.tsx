import { useRef, useState, useEffect } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { FadeIn, RevealText, MagneticButton, GlassIcon } from '../components/AnimatedElements';

/* ─── 3D Orb Component ─── */
function ContactOrb() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = clock.getElapsedTime() * 0.15;
      meshRef.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.1) * 0.1;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={1.2}>
      <mesh ref={meshRef} scale={2.2}>
        <icosahedronGeometry args={[1, 8]} />
        <MeshDistortMaterial
          color="#1a1a2e"
          emissive="#0a0a1a"
          emissiveIntensity={0.3}
          roughness={0.15}
          metalness={0.95}
          distort={0.25}
          speed={2}
          envMapIntensity={1.5}
        />
      </mesh>
      {/* Inner glow sphere */}
      <mesh scale={1.8}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.02} />
      </mesh>
    </Float>
  );
}

function ContactScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 45 }}
      style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
      gl={{ alpha: true, antialias: true }}
    >
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 5, 5]} intensity={0.8} color="#ffffff" />
      <directionalLight position={[-3, -2, 4]} intensity={0.4} color="#4a9eff" />
      <pointLight position={[0, 3, 2]} intensity={0.6} color="#8b5cf6" />
      <pointLight position={[-2, -1, 3]} intensity={0.3} color="#06b6d4" />
      <ContactOrb />
    </Canvas>
  );
}

/* ─── Floating Particles ─── */
function FloatingParticles() {
  const [particles, setParticles] = useState<Array<{
    id: number;
    x: number;
    y: number;
    size: number;
    duration: number;
    delay: number;
    opacity: number;
  }>>([]);

  useEffect(() => {
    setParticles(Array.from({ length: 40 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 15 + 10,
      delay: Math.random() * 5,
      opacity: Math.random() * 0.3 + 0.05,
    })));
  }, []);

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 0 }}>
      {particles.map(p => (
        <motion.div
          key={p.id}
          animate={{
            y: [0, -30, 0],
            x: [0, Math.sin(p.id) * 15, 0],
            opacity: [p.opacity, p.opacity * 2, p.opacity],
          }}
          transition={{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.6)',
            filter: 'blur(0.5px)',
          }}
        />
      ))}
    </div>
  );
}

/* ─── Premium Contact Card ─── */
function ContactCard({
  iconType,
  label,
  value,
  href,
  accentColor,
  delay,
  description,
}: {
  iconType: 'whatsapp' | 'email';
  label: string;
  value: string;
  href: string;
  accentColor: string;
  delay: number;
  description: string;
}) {
  const [hovered, setHovered] = useState(false);

  // Custom sleek SVG icons
  const renderIcon = () => {
    if (iconType === 'whatsapp') {
      return (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="url(#wa-grad)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <defs>
            <linearGradient id="wa-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor={accentColor} />
            </linearGradient>
          </defs>
          <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
          <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
        </svg>
      );
    }
    return (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="url(#mail-grad)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <defs>
          <linearGradient id="mail-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor={accentColor} />
          </linearGradient>
        </defs>
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    );
  };

  return (
    <FadeIn delay={delay}>
      <MagneticButton distance={0.3}>
        <motion.a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          whileHover={{ scale: 1.02, y: -4 }}
          whileTap={{ scale: 0.98 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            gap: '24px',
            padding: '56px 40px',
            borderRadius: 'var(--radius-xl)',
            background: hovered
              ? 'rgba(25, 25, 25, 0.6)'
              : 'rgba(15, 15, 15, 0.4)',
            backdropFilter: 'blur(32px) saturate(1.5)',
            WebkitBackdropFilter: 'blur(32px) saturate(1.5)',
            border: `1px solid ${hovered ? 'rgba(255,255,255,0.15)' : 'rgba(255,255,255,0.05)'}`,
            boxShadow: hovered
              ? `0 30px 60px rgba(0,0,0,0.8), 0 0 60px ${accentColor}20, inset 0 1px 0 rgba(255,255,255,0.15)`
              : '0 10px 30px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.05)',
            cursor: 'pointer',
            textDecoration: 'none',
            color: 'inherit',
            transition: 'background 400ms, border 400ms, box-shadow 500ms',
            position: 'relative',
            overflow: 'hidden',
            minHeight: '340px',
            justifyContent: 'center',
          }}
        >
          {/* Advanced Holographic Hover Wash */}
          <motion.div
            animate={{ opacity: hovered ? 1 : 0, scale: hovered ? 1 : 0.8 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            style={{
              position: 'absolute',
              inset: 0,
              background: `radial-gradient(circle at 50% 0%, ${accentColor}15, transparent 70%)`,
              pointerEvents: 'none',
            }}
          />

          {/* Premium Icon Container */}
          <div style={{ position: 'relative', zIndex: 1, marginBottom: '8px' }}>
             <motion.div
               animate={{ 
                 boxShadow: hovered 
                   ? `0 0 30px ${accentColor}40, inset 0 2px 10px rgba(255,255,255,0.2)` 
                   : `0 0 15px rgba(0,0,0,0.5), inset 0 1px 2px rgba(255,255,255,0.1)`
               }}
               style={{
                 width: '80px',
                 height: '80px',
                 borderRadius: '50%',
                 background: 'linear-gradient(135deg, rgba(40,40,40,0.8), rgba(10,10,10,0.9))',
                 border: '1px solid rgba(255,255,255,0.08)',
                 display: 'flex',
                 alignItems: 'center',
                 justifyContent: 'center',
                 position: 'relative',
                 overflow: 'hidden'
               }}
             >
               {/* Inner glass reflection */}
               <div style={{
                 position: 'absolute',
                 top: 0, left: 0, right: 0, height: '50%',
                 background: 'linear-gradient(to bottom, rgba(255,255,255,0.1), transparent)',
                 borderRadius: '50% 50% 0 0'
               }}/>
               
               <motion.div
                 animate={{ scale: hovered ? 1.1 : 1, y: hovered ? -2 : 0 }}
                 transition={{ type: 'spring', stiffness: 400, damping: 15 }}
               >
                 {renderIcon()}
               </motion.div>
             </motion.div>
          </div>

          <div style={{ position: 'relative', zIndex: 1 }}>
            <span
              className="label-mono"
              style={{
                color: hovered ? '#ffffff' : accentColor,
                fontSize: '0.65rem',
                letterSpacing: '0.25em',
                marginBottom: '12px',
                display: 'block',
                transition: 'color 300ms'
              }}
            >
              {label}
            </span>
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.2rem, 2vw, 1.6rem)',
                fontWeight: 600,
                letterSpacing: '-0.02em',
                color: 'var(--on-surface)',
                marginBottom: '16px',
                textShadow: hovered ? `0 0 20px ${accentColor}40` : 'none',
                transition: 'text-shadow 300ms'
              }}
            >
              {value}
            </h3>
            <p
              className="body-sm"
              style={{
                opacity: hovered ? 0.8 : 0.5,
                maxWidth: '280px',
                margin: '0 auto',
                lineHeight: 1.6,
                transition: 'opacity 300ms'
              }}
            >
              {description}
            </p>
          </div>

          {/* Arrow indicator */}
          <motion.div
            animate={{ opacity: hovered ? 1 : 0.3, y: hovered ? 0 : 8, scale: hovered ? 1 : 0.8 }}
            transition={{ duration: 0.3 }}
            style={{ 
              position: 'relative', 
              zIndex: 1,
              marginTop: '8px',
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              background: hovered ? 'rgba(255,255,255,0.1)' : 'transparent',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: hovered ? '1px solid rgba(255,255,255,0.1)' : '1px solid transparent',
            }}
          >
            <span
              className="material-icons-outlined"
              style={{ fontSize: '18px', color: hovered ? '#ffffff' : accentColor }}
            >
              arrow_outward
            </span>
          </motion.div>
        </motion.a>
      </MagneticButton>
    </FadeIn>
  );
}

/* ─── Status Indicator ─── */
function StatusPulse() {
  return (
    <FadeIn delay={0.3}>
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '12px',
          padding: '10px 24px',
          borderRadius: 'var(--radius-full)',
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid rgba(255,255,255,0.06)',
        }}
      >
        <div style={{ position: 'relative', width: '8px', height: '8px' }}>
          <motion.div
            animate={{ scale: [1, 2.5, 1], opacity: [0.6, 0, 0.6] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              position: 'absolute',
              inset: 0,
              borderRadius: '50%',
              background: '#22c55e',
            }}
          />
          <div
            style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              background: '#22c55e',
              boxShadow: '0 0 8px #22c55e',
            }}
          />
        </div>
        <span
          className="label-mono"
          style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.6)' }}
        >
          AVAILABLE FOR NEW PROJECTS
        </span>
      </div>
    </FadeIn>
  );
}

/* ─── Mouse Glow Effect ─── */
function MouseGlow() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const glowX = useTransform(mouseX, (v) => v - 300);
  const glowY = useTransform(mouseY, (v) => v - 300);

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener('mousemove', handleMouse);
    return () => window.removeEventListener('mousemove', handleMouse);
  }, [mouseX, mouseY]);

  return (
    <motion.div
      style={{
        position: 'fixed',
        left: glowX,
        top: glowY,
        width: 600,
        height: 600,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(139,92,246,0.04) 0%, transparent 70%)',
        pointerEvents: 'none',
        zIndex: 0,
        filter: 'blur(40px)',
      }}
    />
  );
}

/* ═══════════════════════════════════════════
   CONTACT PAGE
   ═══════════════════════════════════════════ */

export default function ContactPage() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  return (
    <>
      <MouseGlow />
      <div className="content-layer">
        <Navbar />

        {/* ═══ Hero Section with 3D ═══ */}
        <section
          style={{
            position: 'relative',
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
          }}
        >
          <FloatingParticles />

          {/* 3D Background */}
          {!isMobile && (
            <div style={{ position: 'absolute', inset: 0, opacity: 0.5, zIndex: 0 }}>
              <ContactScene />
            </div>
          )}

          {/* Radial gradient overlays */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'radial-gradient(ellipse at 30% 20%, rgba(139,92,246,0.08) 0%, transparent 50%)',
              pointerEvents: 'none',
              zIndex: 1,
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'radial-gradient(ellipse at 70% 80%, rgba(6,182,212,0.06) 0%, transparent 50%)',
              pointerEvents: 'none',
              zIndex: 1,
            }}
          />

          <div
            className="container"
            style={{
              position: 'relative',
              zIndex: 2,
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              paddingTop: '120px',
              paddingBottom: '80px',
            }}
          >
            <StatusPulse />

            <div style={{ marginTop: '48px', marginBottom: '24px' }}>
              <RevealText className="display-xl" delay={0.2}>
                LET'S BUILD
              </RevealText>
              <RevealText className="display-xl text-chrome" delay={0.5}>
                SOMETHING GREAT.
              </RevealText>
            </div>

            <FadeIn delay={1.0}>
              <p
                className="body-xl"
                style={{
                  maxWidth: '600px',
                  margin: '0 auto',
                  lineHeight: 1.8,
                }}
              >
                Ready to transform your vision into a stunning digital reality?
                Reach out and let's start the conversation.
              </p>
            </FadeIn>

            {/* Scroll indicator */}
            <FadeIn delay={1.4}>
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                style={{ marginTop: '64px' }}
              >
                <span
                  className="material-icons-outlined"
                  style={{ fontSize: '28px', color: 'rgba(255,255,255,0.25)' }}
                >
                  expand_more
                </span>
              </motion.div>
            </FadeIn>
          </div>
        </section>

        {/* ═══ Contact Methods Section ═══ */}
        <section
          style={{
            padding: isMobile ? '80px 0' : '160px 0',
            background: 'var(--surface-low)',
            position: 'relative',
            borderTop: '1px solid rgba(255,255,255,0.03)',
          }}
        >
          {/* Ambient glow */}
          <div
            style={{
              position: 'absolute',
              top: '0',
              left: '50%',
              transform: 'translateX(-50%)',
              width: '800px',
              height: '400px',
              background: 'radial-gradient(ellipse, rgba(139,92,246,0.05) 0%, transparent 70%)',
              pointerEvents: 'none',
            }}
          />

          <div className="container" style={{ position: 'relative', zIndex: 1 }}>
            <FadeIn>
              <div style={{ textAlign: 'center', marginBottom: '80px' }}>
                <span className="label-mono" style={{ marginBottom: '16px', display: 'block' }}>
                  GET IN TOUCH
                </span>
                <h2
                  className="headline-lg"
                  style={{ marginBottom: '16px' }}
                >
                  Choose Your Channel.
                </h2>
                <p className="body-lg" style={{ maxWidth: '500px', margin: '0 auto' }}>
                  We're just a message away. Pick the method that works best for you.
                </p>
              </div>
            </FadeIn>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)',
                gap: '32px',
                maxWidth: '900px',
                margin: '0 auto',
              }}
            >
              <ContactCard
                iconType="whatsapp"
                label="WHATSAPP"
                value="+44 7988 548928"
                href="https://wa.me/447988548928"
                accentColor="#25D366"
                delay={0.2}
                description="Quick responses, real-time collaboration. Message us directly on WhatsApp."
              />
              <ContactCard
                iconType="email"
                label="EMAIL"
                value="amairi.studio@gmail.com"
                href="mailto:amairi.studio@gmail.com"
                accentColor="#8B5CF6"
                delay={0.4}
                description="For detailed briefs & formal inquiries. We respond within 24 hours."
              />
            </div>
          </div>
        </section>

        {/* ═══ CTA / Final Section ═══ */}
        <section
          style={{
            padding: isMobile ? '100px 0' : '200px 0',
            position: 'relative',
            overflow: 'hidden',
            textAlign: 'center',
          }}
        >
          {/* Big ambient glow */}
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '1000px',
              height: '600px',
              background: 'radial-gradient(ellipse, rgba(6,182,212,0.06) 0%, transparent 60%)',
              pointerEvents: 'none',
            }}
          />

          <div className="container" style={{ position: 'relative', zIndex: 1 }}>
            <FadeIn>
              <GlassIcon icon="rocket_launch" variant="hero" size="48px" accentColor="#06b6d4" />
            </FadeIn>

            <FadeIn delay={0.2}>
              <h2
                className="display-sm"
                style={{ marginTop: '40px', marginBottom: '24px' }}
              >
                Every great project starts{' '}
                <span className="text-iridescent">with a conversation.</span>
              </h2>
            </FadeIn>

            <FadeIn delay={0.4}>
              <p
                className="body-lg"
                style={{ maxWidth: '560px', margin: '0 auto 48px', lineHeight: 1.8 }}
              >
                Whether you have a fully-formed concept or just a spark of an idea,
                we're here to help you architect your digital vision from the ground up.
              </p>
            </FadeIn>

            <FadeIn delay={0.6}>
              <div
                style={{
                  display: 'flex',
                  gap: '16px',
                  justifyContent: 'center',
                  flexWrap: 'wrap',
                }}
              >
                <a href="https://wa.me/447988548928" target="_blank" rel="noopener noreferrer" className="btn-chrome" style={{ gap: '10px' }}>
                  <span className="material-icons-outlined" style={{ fontSize: '18px' }}>chat</span>
                  Message on WhatsApp
                </a>
                <a href="mailto:amairi.studio@gmail.com" className="btn-ghost" style={{ gap: '10px' }}>
                  <span className="material-icons-outlined" style={{ fontSize: '18px' }}>mail</span>
                  Send an Email
                </a>
              </div>
            </FadeIn>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}
