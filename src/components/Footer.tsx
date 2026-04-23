import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { GlassIcon } from './AnimatedElements';

const socialLinks = [
  { label: 'Instagram', icon: 'camera_alt', href: '#' },
  { label: 'LinkedIn', icon: 'business_center', href: '#' },
  { label: 'Behance', icon: 'palette', href: '#' },
  { label: 'Dribbble', icon: 'sports_basketball', href: '#' },
];

export default function Footer() {
  return (
    <footer
      style={{
        background: 'var(--surface-container-low)',
        padding: '80px 0 40px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Ambient glow */}
      <div
        style={{
          position: 'absolute',
          top: '-200px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '600px',
          height: '400px',
          background: 'radial-gradient(ellipse, rgba(0, 241, 254, 0.04) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          style={{ textAlign: 'center', marginBottom: '64px' }}
        >
          <div style={{ textAlign: 'center', marginBottom: '80px' }}>
            <h2 className="display-xl text-chrome" style={{ fontSize: 'clamp(3rem, 15vw, 12rem)', lineHeight: 0.9, letterSpacing: '-0.05em' }}>
              AMAIRI.STUDIO
            </h2>
          </div>
          <p className="label-sm text-muted" style={{ marginBottom: '16px' }}>
            Ready to build?
          </p>
          <h2 className="display-md" style={{ marginBottom: '32px' }}>
            Transform your digital<br />
            presence with{' '}
            <span style={{ color: 'var(--primary)' }}>high-fidelity</span>{' '}
            design engineering.
          </h2>
          <Link to="/contact" className="btn-primary" style={{ fontSize: '1rem', padding: '16px 36px' }}>
            Start a Project
            <span className="material-icons-outlined" style={{ fontSize: '18px' }}>arrow_outward</span>
          </Link>
        </motion.div>

        {/* Divider */}
        <div
          style={{
            height: '1px',
            background: 'linear-gradient(90deg, transparent, rgba(73, 72, 71, 0.3), transparent)',
            marginBottom: '40px',
          }}
        />

        {/* Bottom row */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '24px',
          }}
        >
          {/* Logo */}
          <Link
            to="/"
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: '1.1rem',
              color: 'var(--primary)',
            }}
          >
            AMAIRI.STUDIO
          </Link>

          {/* Social */}
          <div style={{ display: 'flex', gap: '8px' }}>
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                aria-label={link.label}
                style={{
                  display: 'block',
                  transition: 'transform 300ms',
                }}
              >
                <GlassIcon 
                  icon={link.icon} 
                  variant="mini" 
                  size="18px" 
                  accentColor="var(--primary)" 
                />
              </a>
            ))}
          </div>

          {/* Copyright */}
          <p className="body-sm text-dim">
            © {new Date().getFullYear()} AMAIRI.STUDIO. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
