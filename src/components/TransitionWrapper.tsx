import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';

export default function TransitionWrapper({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const [displayLocation, setDisplayLocation] = useState(location);
  const [transitionStage, setTransitionStage] = useState('idle');

  useEffect(() => {
    if (location !== displayLocation) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setTransitionStage('wiping');
      const timer = setTimeout(() => {
        setDisplayLocation(location);
        setTransitionStage('revealing');
      }, 450);
      return () => clearTimeout(timer);
    }
  }, [location, displayLocation]);

  return (
    <div style={{ position: 'relative', width: '100%', minHeight: '100vh', background: 'var(--surface)', overflow: 'hidden' }}>
      {/* Route Content with cinematic scale/fade */}
      <motion.div 
        key={displayLocation.pathname}
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 1.02 }}
        transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
      >
        {children}
      </motion.div>

      {/* Primary Liquid Wipe Overlay */}
      <AnimatePresence mode="wait">
        {(transitionStage === 'wiping' || transitionStage === 'revealing') && (
          <>
            {/* Shutter Layer (Deep Obsidian) */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ 
                x: transitionStage === 'wiping' ? '0%' : '100%' 
              }}
              transition={{ 
                duration: 0.55, 
                ease: [0.76, 0, 0.24, 1],
                delay: 0.05 // Slight offset for the second layer
              }}
              style={{
                position: 'fixed',
                inset: 0,
                zIndex: 9999,
                background: '#0a0a0a',
                pointerEvents: 'none',
                borderRadius: transitionStage === 'wiping' 
                  ? '0 30% 30% 0 / 0 50% 50% 0' 
                  : '30% 0 0 30% / 50% 0 0 50%'
              }}
            />
            
            {/* Branding Layer (Liquid Chrome/Primary) */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ 
                x: transitionStage === 'wiping' ? '0%' : '100%' 
              }}
              onAnimationComplete={() => {
                if (transitionStage === 'revealing') setTransitionStage('idle');
              }}
              transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
              style={{
                position: 'fixed',
                inset: 0,
                zIndex: 9998,
                background: 'var(--primary)',
                pointerEvents: 'none',
                borderRadius: transitionStage === 'wiping' 
                  ? '0 40% 40% 0 / 0 50% 50% 0' 
                  : '40% 0 0 40% / 50% 0 0 50%'
              }}
            >
               <div style={{ 
                 position: 'absolute', 
                 top: '50%', left: '50%', 
                 transform: 'translate(-50%, -50%)',
                 fontFamily: 'var(--font-display)',
                 fontSize: '1rem',
                 fontWeight: 800,
                 letterSpacing: '1em',
                 color: 'var(--on-primary)',
                 opacity: 0.15
               }}>
                 AMAIRI.STUDIO
               </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
