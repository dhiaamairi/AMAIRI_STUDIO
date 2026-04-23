import { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';

/* ─── Reveal Text: character-by-character animation ─── */

export function RevealText({
  children,
  className = '',
  delay = 0,
  as: Tag = 'h1',
}: {
  children: string;
  className?: string;
  delay?: number;
  as?: React.ElementType;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px' });
  const words = children.split(' ');

  const TagComponent = Tag as any;

  return (
    <TagComponent ref={ref as React.RefObject<HTMLHeadingElement>} className={className} style={{ display: 'flex', flexWrap: 'wrap', gap: '0 0.3em' }}>
      {words.map((word, wi) => (
        <span key={wi} style={{ display: 'inline-flex', overflow: 'hidden' }}>
          {word.split('').map((char, ci) => (
            <motion.span
              key={`${wi}-${ci}`}
              initial={{ y: '110%', opacity: 0 }}
              animate={inView ? { y: 0, opacity: 1 } : {}}
              transition={{
                duration: 0.5,
                delay: delay + wi * 0.08 + ci * 0.03,
                ease: [0.34, 1.56, 0.64, 1],
              }}
              style={{ display: 'inline-block' }}
            >
              {char}
            </motion.span>
          ))}
        </span>
      ))}
    </TagComponent>
  );
}

/* ─── Fade In Section: scroll-triggered fade ─── */

export function FadeIn({
  children,
  delay = 0,
  direction = 'up',
  className = '',
  style,
}: {
  children: React.ReactNode;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
  className?: string;
  style?: React.CSSProperties;
}) {
  const directionMap = {
    up: { y: 40, x: 0 },
    down: { y: -40, x: 0 },
    left: { y: 0, x: 40 },
    right: { y: 0, x: -40 },
  };

  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: 0, ...directionMap[direction] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '0px' }}
      transition={{
        duration: 0.7,
        delay,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
    >
      {children}
    </motion.div>
  );
}

/* ─── Animated Counter: count up on view ─── */

export function AnimatedCounter({
  value,
  suffix = '',
  prefix = '',
  className = '',
}: {
  value: string;
  suffix?: string;
  prefix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [display, setDisplay] = useState('0');

  useEffect(() => {
    if (!inView) return;

    const numericPart = value.replace(/[^0-9.]/g, '');
    const targetNum = parseFloat(numericPart);
    const nonNumeric = value.replace(/[0-9.]/g, '');

    if (isNaN(targetNum)) {
      setDisplay(value);
      return;
    }

    const duration = 2000;
    const steps = 60;
    const stepDuration = duration / steps;
    let current = 0;

    const timer = setInterval(() => {
      current++;
      const progress = current / steps;
      const eased = 1 - Math.pow(1 - progress, 4);
      const currentVal = Math.round(eased * targetNum * 10) / 10;

      if (Number.isInteger(targetNum)) {
        setDisplay(Math.round(currentVal) + nonNumeric);
      } else {
        setDisplay(currentVal.toFixed(1) + nonNumeric);
      }

      if (current >= steps) {
        setDisplay(value);
        clearInterval(timer);
      }
    }, stepDuration);

    return () => clearInterval(timer);
  }, [inView, value]);

  return (
    <span ref={ref} className={className}>
      {prefix}{display}{suffix}
    </span>
  );
}

/* ─── Gradient Text ─── */

export function GradientText({
  children,
  from = 'var(--primary)',
  to = 'var(--primary-container)',
  className = '',
  style,
}: {
  children: React.ReactNode;
  from?: string;
  to?: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <span
      className={className}
      style={{
        background: `linear-gradient(135deg, ${from}, ${to})`,
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
        ...style,
      }}
    >
      {children}
    </span>
  );
}

/* ─── Staggered Children ─── */

export function StaggerContainer({
  children,
  className = '',
  style,
  stagger = 0.1,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  stagger?: number;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      style={style}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
            delayChildren: delay,
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = '',
  style,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <motion.div
      className={className}
      style={style}
      variants={{
        hidden: { opacity: 0, y: 30 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

/* ─── Typewriter Cycle ─── */

export function TypewriterCycle({
  words,
  className = '',
  typingSpeed = 100,
  deletingSpeed = 50,
  delayBetween = 2000,
}: {
  words: string[];
  className?: string;
  typingSpeed?: number;
  deletingSpeed?: number;
  delayBetween?: number;
}) {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [blink, setBlink] = useState(true);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (index === words.length) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIndex(0);
      return;
    }

    if (
      subIndex === words[index].length + 1 &&
      !isDeleting
    ) {
      setTimeout(() => setIsDeleting(true), delayBetween);
      return;
    }

    if (subIndex === 0 && isDeleting) {
      setIsDeleting(false);
      setIndex((prev) => (prev + 1) % words.length);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (isDeleting ? -1 : 1));
    }, Math.max(isDeleting ? deletingSpeed : typingSpeed, parseInt((Math.random() * 50).toFixed(0))));

    return () => clearTimeout(timeout);
  }, [subIndex, index, isDeleting, words, typingSpeed, deletingSpeed, delayBetween]);

  useEffect(() => {
    const timeout2 = setInterval(() => setBlink((prev) => !prev), 500);
    return () => clearInterval(timeout2);
  }, []);

  return (
    <span className={className}>
      {`${words[index].substring(0, subIndex)}`}
      <motion.span
        initial={{ opacity: 1 }}
        animate={{ opacity: blink ? 1 : 0 }}
        transition={{ duration: 0.1 }}
      >
        |
      </motion.span>
    </span>
  );
}

/* ─── Glass Icon: Celestial Liquid Orb (Performance Optimized) ─── */

export function GlassIcon({
  icon,
  size = '40px',
  color = 'var(--on-surface)',
  accentColor = 'var(--primary)',
  className = '',
  variant = 'card', // 'hero' | 'card' | 'mini'
}: {
  icon: string;
  size?: string;
  color?: string;
  accentColor?: string;
  className?: string;
  variant?: 'hero' | 'card' | 'mini';
}) {
  const multipliers = {
    hero: 3.5,
    card: 2.2,
    mini: 1.6
  };
  
  const mult = multipliers[variant];
  const containerSize = `calc(${size} * ${mult})`;

  return (
    <div className={className} style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      {/* 1. Optimized Unified Atmospheric Bloom */}
      <motion.div
        animate={{
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        style={{
          position: 'absolute',
          width: `calc(${containerSize} * 1.8)`,
          height: `calc(${containerSize} * 1.8)`,
          background: `radial-gradient(circle, ${accentColor} 0%, ${accentColor}33 30%, transparent 70%)`,
          filter: 'blur(30px)',
          zIndex: 0,
          pointerEvents: 'none'
        }}
      />

      {/* 2. The Liquid Orb Body (Optimized) */}
      <motion.div
        whileHover={{ scale: 1.05 }}
        style={{
          position: 'relative',
          width: containerSize,
          height: containerSize,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: '50%',
          // High-Performance Surface Gradient
          background: `radial-gradient(circle at 35% 35%, rgba(255,255,255,0.08) 0%, rgba(0,0,0,0.85) 100%)`,
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          boxShadow: `
            inset 0 0 15px rgba(255,255,255,0.03),
            0 12px 24px rgba(0,0,0,0.4)
          `,
          overflow: 'hidden',
          zIndex: 1
        }}
      >
        {/* Simplified Rim Glow (Prevents constant high-cost repaints) */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: `conic-gradient(from 45deg, transparent 0%, ${accentColor}11 25%, transparent 50%, ${accentColor}11 75%, transparent 100%)`,
            zIndex: 1,
            opacity: 0.5,
          }}
        />

        {/* Static Refractive Highlight */}
        <div style={{
          position: 'absolute',
          top: '15%',
          left: '20%',
          width: '30%',
          height: '30%',
          background: 'radial-gradient(circle, rgba(255,255,255,0.12) 0%, transparent 80%)',
          filter: 'blur(4px)',
          zIndex: 2,
        }} />

        {/* The Icon */}
        <span 
          className="material-icons-outlined" 
          style={{ 
            fontSize: size, 
            color: color,
            zIndex: 3,
            textShadow: `0 0 15px ${accentColor}66`,
            filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))'
          }}
        >
          {icon}
        </span>
      </motion.div>
    </div>
  );
}

/* ─── Magnetic Button: Tactile hover interaction ─── */

export function MagneticButton({
  children,
  className = '',
  distance = 0.5,
}: {
  children: React.ReactNode;
  className?: string;
  distance?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const x = (clientX - (left + width / 2)) * distance;
    const y = (clientY - (top + height / 2)) * distance;
    setPosition({ x, y });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: 'spring', stiffness: 150, damping: 15, mass: 0.1 }}
      style={{ display: 'inline-block' }}
    >
      {children}
    </motion.div>
  );
}
