import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { useRef } from 'react';
import { FadeIn } from './AnimatedElements';

const processes = [
  {
    id: '01',
    title: 'CONTEXT & DISCOVERY',
    duration: '1-2 DAYS',
    description: 'We deep-dive into your business DNA. Aligning objectives, audience archetypes, and market tension to define the growth path for your brand, ads, and social presence.',
    details: ['Market Analysis', 'Brand Strategy', 'Growth Objectives']
  },
  {
    id: '02',
    title: 'STRATEGIC ARCHITECTURE',
    duration: '1 WEEK',
    description: 'Mapping the skeletal logic. We architect wireframes and user flows that ensure intuitive navigation for complex web apps and mobile ecosystems.',
    details: ['UX Wireframing', 'Content Mapping', 'Technical Logic']
  },
  {
    id: '03',
    title: 'SENSORY VISUAL IDENTITY',
    duration: '1-2 WEEKS',
    description: 'Where minimalism meets high-fidelity. We craft the UI, choreographed motions, and 3D orbs that define your cinematic visual identity and advertising assets.',
    details: ['UI Design', '3D Asset Creation', 'Motion Systems']
  },
  {
    id: '04',
    title: 'ENGINEERING & PRODUCTION',
    duration: '2-4 WEEKS',
    description: 'High-performance implementation. We build your digital ecosystem using modern stacks and produce high-impact social content pipelines.',
    details: ['Next.js Development', 'WebGL Integration', 'Content Production']
  },
  {
    id: '05',
    title: 'QA & Launch',
    duration: '1 WEEK',
    description: 'The final polish. Rigorous stress testing, SEO optimization, and campaign activation to ensure a flawless entry into the digital amairi.',
    details: ['Performance Audit', 'SEO Setup', 'Deployment']
  },
];

export default function ProcessSection() {
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <section ref={containerRef} style={{ padding: '160px 0', position: 'relative', overflow: 'hidden' }}>
      <div className="container">
        <div style={{ marginBottom: '120px', textAlign: 'center' }}>
          <FadeIn>
            <span className="label-mono" style={{ color: 'var(--primary)', marginBottom: '24px', display: 'block' }}>OUR METHODOLOGY</span>
            <h2 className="display-lg">The Architecture of Progress.</h2>
          </FadeIn>
        </div>

        <div style={{ position: 'relative', maxWidth: '900px', margin: '0 auto' }}>
          {/* Background Track Line (Dim) */}
          <div
            style={{
              position: 'absolute',
              left: isMobile ? '20px' : '50%',
              top: 0,
              bottom: 0,
              width: '1px',
              background: 'rgba(255,255,255,0.05)',
              transform: isMobile ? 'none' : 'translateX(-50%)',
              zIndex: 0
            }}
          />

          {/* Active Progress Line (Liquid Chrome) */}
          <motion.div
            style={{
              position: 'absolute',
              left: isMobile ? '20px' : '50%',
              top: 0,
              width: '1px',
              height: '100%',
              background: 'linear-gradient(to bottom, var(--primary), #ffffff, var(--primary))',
              transform: isMobile ? 'none' : 'translateX(-50%)',
              originY: 0,
              scaleY,
              zIndex: 1,
              boxShadow: '0 0 20px rgba(0, 241, 254, 0.4)'
            }}
          />

          <div style={{ display: 'flex', flexDirection: 'column', gap: isMobile ? '60px' : '100px' }}>
            {processes.map((step, i) => (
              <div
                key={step.id}
                style={{
                  display: 'flex',
                  justifyContent: isMobile ? 'flex-start' : (i % 2 === 0 ? 'flex-start' : 'flex-end'),
                  alignItems: 'center',
                  width: '100%',
                  position: 'relative',
                  paddingLeft: isMobile ? '50px' : '0',
                  zIndex: 1
                }}
              >
                {/* Node on line with reactive activation */}
                <div
                  style={{
                    position: 'absolute',
                    left: isMobile ? '20px' : '50%',
                    top: '50%',
                    transform: 'translate(-50%, -50%)',
                    zIndex: 3
                  }}
                >
                  {/* Dynamic Inner Core */}
                  <motion.div
                    style={{
                      width: '12px',
                      height: '12px',
                      borderRadius: '50%',
                      background: 'var(--surface)',
                      border: '2px solid var(--primary)',
                      boxShadow: '0 0 10px var(--primary)'
                    }}
                    animate={{
                      scale: scrollYProgress.get() >= (i / (processes.length - 1)) ? 1.3 : 1,
                      borderColor: scrollYProgress.get() >= (i / (processes.length - 1)) ? '#ffffff' : 'var(--primary)',
                      boxShadow: scrollYProgress.get() >= (i / (processes.length - 1)) ? '0 0 25px #ffffff' : '0 0 10px var(--primary)',
                    }}
                    transition={{ duration: 0.4 }}
                  />
                  
                  {/* Atmospheric Glow Pulse for active node */}
                  <AnimatePresence>
                    {scrollYProgress.get() >= (i / (processes.length - 1)) && (
                      <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 2.2, opacity: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
                        style={{
                          position: 'absolute',
                          top: 0, left: 0,
                          width: '100%', height: '100%',
                          borderRadius: '50%',
                          background: 'var(--primary)',
                          zIndex: -1
                        }}
                      />
                    )}
                  </AnimatePresence>
                </div>

                {/* Card */}
                <motion.div
                  initial={{ opacity: 0, x: isMobile ? 20 : (i % 2 === 0 ? -40 : 40) }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  style={{
                    width: isMobile ? '100%' : 'calc(50% - 60px)',
                    padding: isMobile ? '30px' : '40px',
                    background: 'var(--surface-container)',
                    borderRadius: 'var(--radius-xl)',
                    border: '1px solid rgba(255,255,255,0.05)',
                    textAlign: isMobile ? 'left' : (i % 2 === 0 ? 'right' : 'left')
                  }}
                >
                  <span className="label-mono" style={{ color: 'var(--primary)', opacity: 0.5, fontSize: '0.8rem' }}>
                    PHASE {step.id} // {step.duration}
                  </span>
                  <h3 className="title-lg" style={{ marginTop: '16px', marginBottom: '16px', letterSpacing: '0.1em', fontSize: isMobile ? '1.25rem' : '1.5rem' }}>
                    {step.title}
                  </h3>
                  <p className="body-sm" style={{ opacity: 0.7, lineHeight: 1.8, marginBottom: '20px', fontSize: isMobile ? '0.8rem' : '0.875rem' }}>
                    {step.description}
                  </p>
                  <ul style={{ 
                    listStyle: 'none', 
                    padding: 0, 
                    display: 'flex', 
                    flexWrap: 'wrap', 
                    gap: '8px', 
                    justifyContent: isMobile ? 'flex-start' : (i % 2 === 0 ? 'flex-end' : 'flex-start') 
                  }}>
                    {step.details.map((detail) => (
                      <li key={detail} style={{ 
                        fontSize: '0.65rem', 
                        padding: '4px 12px', 
                        borderRadius: '999px', 
                        background: 'rgba(255,255,255,0.05)', 
                        border: '1px solid rgba(255,255,255,0.1)',
                        color: 'var(--primary)',
                        whiteSpace: 'nowrap'
                      }}>
                        {detail}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            ))}
          </div>
        </div>

        {/* Final Month Summary */}
        <FadeIn delay={0.5} style={{ marginTop: '120px', textAlign: 'center' }}>
           <div style={{
             display: 'inline-flex',
             flexDirection: 'column',
             alignItems: 'center',
             padding: '48px 80px',
             borderRadius: 'var(--radius-xl)',
             background: 'var(--surface-highest)',
             border: '1px solid var(--primary)'
           }}>
             <span className="label-mono" style={{ marginBottom: '16px' }}>TOTAL BUILD TIME</span>
             <h4 className="display-sm" style={{ color: 'var(--primary)' }}>1.5 - 2 MONTHS</h4>
             <p className="body-sm" style={{ marginTop: '16px', opacity: 0.6 }}>From conceptual friction to global ecosystem.</p>
           </div>
        </FadeIn>
      </div>
    </section>
  );
}
