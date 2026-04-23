import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { projects } from '../data/projects';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import FloatingShapes from '../components/FloatingShapes';
import ProjectCard from '../components/ProjectCard';
import ProcessSection from '../components/ProcessSection';
import { FadeIn, RevealText, StaggerContainer } from '../components/AnimatedElements';

export default function HomePage() {
  return (
    <>
      <FloatingShapes />
      <div className="content-layer">
        <Navbar />

        {/* ═══ Ultra Premium Hero Section ═══ */}
        <section
          style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Subtle noise texture overlay */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              opacity: 0.03,
              backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")',
              pointerEvents: 'none',
              zIndex: -1,
            }}
          />

          <div className="container" style={{ position: 'relative', zIndex: 2 }}>
            <div style={{ maxWidth: '1000px' }}>
              <FadeIn delay={0.2} direction="down">
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '40px' }}>
                  <div style={{ width: '48px', height: '1px', background: 'var(--on-surface)' }} />
                  <span className="label-mono">DIGITAL DESIGN & ENGINEERING STUDIO</span>
                </div>
              </FadeIn>

              {/* Massive Brutalist/Minimalist Typography */}
              <RevealText className="display-xl" delay={0.4}>
                WE ARCHITECT
              </RevealText>
              <RevealText className="display-xl text-chrome" delay={0.6}>
                DIGITAL REALITIES.
              </RevealText>

                <p
                  className="body-xl"
                  style={{
                    maxWidth: '600px',
                    marginTop: '40px',
                  }}
                >
                  Transforming abstract concepts into high-fidelity digital ecosystems. 
                  Specializing in spatial interfaces, premium engineering, and data-driven growth through cinematic advertising and social strategy.
                </p>

              <FadeIn delay={1.8}>
                <div style={{ display: 'flex', gap: '24px', alignItems: 'center', marginTop: '64px' }}>
                  <Link to="/work" className="btn-chrome">
                    Explore Our Work
                  </Link>
                  <Link to="/contact" className="btn-ghost" style={{ border: 'none', padding: 0 }}>
                    Start Project
                    <span className="material-icons-outlined" style={{ fontSize: '18px' }}>arrow_forward</span>
                  </Link>
                </div>
              </FadeIn>
            </div>
          </div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.5, duration: 1 }}
            style={{
              position: 'absolute',
              bottom: '48px',
              right: 'var(--space-6)',
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
            }}
          >
            <span className="label-mono">SCROLL TO DISCOVER</span>
            <div style={{ width: '64px', height: '1px', background: 'rgba(255,255,255,0.2)', position: 'relative', overflow: 'hidden' }}>
              <motion.div
                animate={{ x: ['-100%', '100%'] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                style={{ position: 'absolute', top: 0, left: 0, width: '50%', height: '100%', background: 'var(--on-surface)' }}
              />
            </div>
          </motion.div>
        </section>

        {/* ═══ Selected Works Section ═══ */}
        <section
          style={{
            background: 'var(--surface-low)',
            padding: '160px 0',
            position: 'relative',
            zIndex: 10,
          }}
        >
          <div className="container">
            {/* Minimalist Header */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-end',
                marginBottom: '80px',
                borderBottom: '1px solid rgba(255,255,255,0.05)',
                paddingBottom: '32px',
              }}
            >
              <div>
                <FadeIn>
                  <h2 className="headline-lg">Selected Works.</h2>
                </FadeIn>
              </div>
              <FadeIn delay={0.2}>
                <Link to="/work" className="label-mono" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--on-surface)' }}>
                  VIEW ARCHIVE
                  <span className="material-icons-outlined" style={{ fontSize: '16px' }}>arrow_forward</span>
                </Link>
              </FadeIn>
            </div>

            {/* Vertical Stack List layout instead of grid to feel more editorial */}
            <StaggerContainer
              stagger={0.2}
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '80px',
              }}
            >
              {projects.slice(0, 3).map((project, i) => (
                <ProjectCard key={project.id} project={project} index={i} />
              ))}
            </StaggerContainer>
          </div>
        </section>

        {/* ═══ Process Section (Experience Sync) ═══ */}
        <ProcessSection />

        <Footer />
      </div>
    </>
  );
}
