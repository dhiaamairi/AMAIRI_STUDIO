import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import type { Project } from '../data/projects';

/* ─── Immersive Card 3D Setup ─── */

function InteractiveCardPreview({ url, imageUrl, projectColor, title }: { url?: string, imageUrl?: string, projectColor?: string, title?: string }) {
  const [isMobile, setIsMobile] = useState(typeof window !== 'undefined' ? window.innerWidth < 768 : false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  if (!url && !imageUrl) return null;
  const isNavy = projectColor === 'secondary';
  const isElectric = projectColor === 'tertiary';
  const bgColor = isNavy ? '#000c24' : isElectric ? '#08080c' : '#000';
  
  return (
    <motion.div
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: isMobile ? '16px' : '32px',
      }}
    >
      <motion.div
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        style={{
          width: '100%',
          height: '100%',
          borderRadius: '12px',
          background: 'var(--surface-high)',
          border: '1px solid rgba(255,255,255,0.08)',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: isNavy
            ? '0 40px 80px -20px rgba(0, 17, 58, 0.6), 0 0 0 1px rgba(255,255,255,0.02)'
            : isElectric
              ? '0 40px 80px -20px rgba(0, 212, 255, 0.15), 0 0 0 1px rgba(0,212,255,0.05)'
              : '0 40px 80px -20px rgba(0, 0, 0, 1), 0 0 0 1px rgba(255,255,255,0.02)',
        }}
      >
        <div style={{ height: '24px', background: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', padding: '0 12px', gap: '6px', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
           <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'rgba(255,255,255,0.1)' }} />
           <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'rgba(255,255,255,0.1)' }} />
           <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'rgba(255,255,255,0.1)' }} />
        </div>
        
        <div style={{ flex: 1, position: 'relative', overflow: 'hidden', background: bgColor }}>
          {url && !isMobile ? (
            <div style={{
               width: '200%',
               height: '200%',
               transform: 'scale(0.5)',
               transformOrigin: 'top left',
               position: 'absolute',
               top: 0,
               left: 0
            }}>
              <iframe
                src={url}
                style={{
                  width: '100%',
                  height: '100%',
                  border: 'none',
                  background: bgColor,
                  pointerEvents: 'none'
                }}
                tabIndex={-1}
              />
            </div>
          ) : imageUrl ? (
            <div style={{ width: '100%', height: '100%', position: 'absolute', inset: 0 }}>
              <img 
                src={imageUrl} 
                alt={title || 'Project Preview'} 
                style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
              />
            </div>
          ) : (
            /* Mobile fallback for web apps without imageUrl */
            <div style={{ 
              width: '100%', height: '100%', position: 'absolute', inset: 0,
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              background: `radial-gradient(circle at center, ${
                isNavy ? 'rgba(0,17,58,0.8)' : isElectric ? 'rgba(0,212,255,0.08)' : 'rgba(255,255,255,0.03)'
              }, ${bgColor})`,
              gap: '20px', padding: '24px',
            }}>
              <span className="material-icons-outlined" style={{ 
                fontSize: '40px', 
                color: isElectric ? '#00F1FE' : isNavy ? '#4A90D9' : 'var(--primary-dim)',
                opacity: 0.6 
              }}>
                web
              </span>
              <span style={{ 
                fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '0.9rem',
                color: 'var(--on-surface)', textAlign: 'center', opacity: 0.8
              }}>
                {title || 'Web Application'}
              </span>
            </div>
          )}

          {/* Mobile Launch Button Overlay */}
          {url && isMobile && (
            <div style={{
              position: 'absolute', inset: 0, 
              background: 'rgba(0,0,0,0.5)', 
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              zIndex: 10
            }}>
              <a 
                href={url} 
                target="_blank" 
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                style={{
                  padding: '14px 28px',
                  background: 'var(--on-surface)',
                  color: '#000',
                  borderRadius: '999px',
                  fontFamily: 'var(--font-body)',
                  fontWeight: 700,
                  fontSize: '0.8rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.8)'
                }}
              >
                Launch App <span className="material-icons-outlined" style={{ fontSize: '1rem' }}>open_in_new</span>
              </a>
            </div>
          )}

          {/* Premium Gradient Overlay */}
          <div style={{ 
            position: 'absolute', 
            inset: 0, 
            background: isNavy 
              ? 'linear-gradient(180deg, transparent 0%, rgba(0,12,36,0.3) 60%, rgba(0,20,60,0.8) 100%), radial-gradient(circle at center, transparent 40%, rgba(0,12,36,0.5) 100%)'
              : isElectric
                ? 'linear-gradient(180deg, transparent 0%, rgba(8,8,12,0.3) 60%, rgba(8,8,12,0.9) 100%), radial-gradient(circle at center, transparent 40%, rgba(0,0,0,0.5) 100%)'
                : 'linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.2) 60%, var(--surface-container) 100%), radial-gradient(circle at center, transparent 40%, rgba(0,0,0,0.6) 100%)',
            pointerEvents: 'none',
            zIndex: 2,
          }} />
        </div>
      </motion.div>
    </motion.div>
  );
}

// Project Card Component

export default function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const isEven = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px' }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.25, 1, 0.5, 1] }}
    >
      <Link
        to={`/project/${project.id}`}
        style={{ textDecoration: 'none', color: 'inherit' }}
      >
        <div
          className="project-card"
          style={{
            display: 'grid',
            gridTemplateColumns: isEven ? '1.2fr 1fr' : '1fr 1.2fr',
            minHeight: '480px',
            position: 'relative',
          }}
        >
          {/* 3D Visual Half */}
          <div
            style={{
              order: isEven ? 1 : 2,
              height: '100%',
              minHeight: '360px',
              position: 'relative',
              background: 'radial-gradient(ellipse at center, rgba(255,255,255,0.03), transparent)',
              borderRight: isEven ? '1px solid rgba(255,255,255,0.03)' : 'none',
              borderLeft: !isEven ? '1px solid rgba(255,255,255,0.03)' : 'none',
            }}
          >
            <div style={{ position: 'absolute', inset: '0' }}>
              <InteractiveCardPreview url={project.iframeUrl} imageUrl={project.imageUrl} projectColor={project.color} title={project.title} />
            </div>
          </div>

          {/* Typography / Info Half */}
          <div
            style={{
              order: isEven ? 2 : 1,
              padding: '64px 48px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: '24px',
            }}
          >
            {/* Meta */}
            <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
              <span className="label-mono">{project.category}</span>
              <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'var(--outline)' }} />
              <span className="label-mono" style={{ color: 'var(--outline-light)' }}>{project.year}</span>
            </div>

            {/* Title */}
            <h3 className="headline-lg">{project.title}</h3>

            {/* Subtitle */}
            <p className="body-lg" style={{ color: 'var(--on-surface-variant)' }}>{project.subtitle}</p>

            {/* Call to Action */}
            <div
              style={{
                marginTop: '16px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                fontFamily: 'var(--font-body)',
                fontWeight: 500,
                color: 'var(--primary)',
                letterSpacing: '-0.01em',
              }}
            >
              Explore Case Study
              <motion.span
                className="material-icons-outlined"
                style={{ fontSize: '18px' }}
                initial={{ x: 0 }}
                whileHover={{ x: 5 }}
              >
                arrow_right_alt
              </motion.span>
            </div>
          </div>
        </div>
      </Link>

      {/* Responsive Layout */}
      <style>{`
        @media (max-width: 992px) {
          .project-card {
            grid-template-columns: 1fr !important;
          }
          .project-card > div:first-child, .project-card > div:last-child {
            order: unset !important;
            border-right: none !important;
            border-left: none !important;
          }
          .project-card > div:first-child {
            border-bottom: 1px solid rgba(255,255,255,0.03);
          }
        }
        @media (max-width: 768px) {
          .project-card > div:last-child {
            padding: 32px 24px !important;
          }
        }
      `}</style>
    </motion.div>
  );
}
