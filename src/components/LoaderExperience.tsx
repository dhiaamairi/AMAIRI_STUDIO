import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoaderExperience() {
  const [progress, setProgress] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    // Simulated fast high-speed counter
    const duration = 800; // 0.8s total time
    const interval = 16;
    const step = 100 / (duration / interval);

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => setIsComplete(true), 200);
          return 100;
        }
        // Add a bit of randomness to make it feel more "digital"
        const next = prev + step + (Math.random() * 2);
        return Math.min(next, 100);
      });
    }, interval);

    return () => clearInterval(timer);
  }, []);

  return (
    <AnimatePresence>
      {!isComplete && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            background: '#000000',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden'
          }}
        >
          {/* Liquid Background Distortion (SVG Filter based) */}
          <div style={{ position: 'absolute', inset: 0, opacity: 0.2 }}>
             <motion.div 
               animate={{ 
                 scale: [1, 1.2, 1],
                 rotate: [0, 90, 0]
               }}
               transition={{ duration: 10, repeat: Infinity }}
               style={{ 
                 position: 'absolute', 
                 top: '-50%', left: '-50%', 
                 width: '200%', height: '200%',
                 background: 'radial-gradient(circle, #222 0%, #000 70%)'
               }}
             />
          </div>

          <div style={{ position: 'relative', textAlign: 'center' }}>
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(4rem, 15vw, 10rem)',
                fontWeight: 800,
                letterSpacing: '-0.02em',
                color: 'var(--on-surface)',
                display: 'flex',
                alignItems: 'baseline',
                gap: '8px'
              }}
            >
              <span style={{ fontVariantNumeric: 'tabular-nums' }}>{Math.round(progress)}</span>
              <span style={{ fontSize: '0.25em', opacity: 0.3 }}>%</span>
            </motion.div>

            <div style={{
              marginTop: '40px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '12px'
            }}>
              <span className="label-mono" style={{ fontSize: '0.7rem', opacity: 0.5, letterSpacing: '0.5em' }}>
                INITIALIZING CORE
              </span>
              <div style={{ width: '200px', height: '1px', background: 'rgba(255,255,255,0.1)', position: 'relative' }}>
                <motion.div
                  style={{ 
                    position: 'absolute', 
                    top: 0, left: 0, 
                    height: '100%', 
                    background: 'var(--primary)',
                    width: `${progress}%`
                  }}
                />
              </div>
            </div>
          </div>

          {/* Liquid Wipe Effect for Exit */}
          <motion.div 
            initial={{ y: '100%' }}
            animate={progress === 100 ? { y: '0%' } : { y: '100%' }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            style={{
              position: 'absolute',
              inset: 0,
              background: 'var(--primary)',
              zIndex: 10,
              pointerEvents: 'none',
              borderRadius: '50% 50% 0 0 / 10% 10% 0 0'
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
