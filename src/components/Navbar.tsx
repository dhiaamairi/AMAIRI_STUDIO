import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { label: 'Work', path: '/work' },
  { label: 'Studio', path: '/about' },
  { label: 'Process', path: '/process' },
  { label: 'Contact', path: '/contact' },
];

const mobileBottomLinks = [
  { label: 'Home', path: '/', icon: 'home' },
  { label: 'Work', path: '/work', icon: 'work_outline' },
  { label: 'Studio', path: '/about', icon: 'groups' },
  { label: 'Process', path: '/process', icon: 'route' },
  { label: 'Contact', path: '/contact', icon: 'mail_outline' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1200);
  const location = useLocation();

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMobileOpen(false);
  }, [location]);

  const isMobile = windowWidth < 768;

  return (
    <>
      {/* Desktop Floating Nav */}
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.34, 1.56, 0.64, 1] }}
        style={{
          position: 'fixed',
          top: isMobile ? '16px' : '24px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 100,
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          width: 'auto',
          justifyContent: 'flex-start',
          padding: '8px 12px',
          borderRadius: '9999px',
          background: scrolled ? 'rgba(15, 15, 15, 0.5)' : 'rgba(20, 20, 20, 0.25)',
          backdropFilter: 'blur(32px) saturate(180%)',
          WebkitBackdropFilter: 'blur(32px) saturate(180%)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          borderTop: '1px solid rgba(255, 255, 255, 0.2)',
          boxShadow: scrolled ? '0 30px 60px rgba(0,0,0,0.8), inset 0 1px 0 rgba(255,255,255,0.1)' : 'inset 0 1px 0 rgba(255,255,255,0.1)',
          transition: 'all 500ms cubic-bezier(0.4, 0, 0.2, 1)',
        }}
      >
        <Link
          to="/"
          className="nav-logo"
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            fontSize: '0.95rem',
            letterSpacing: '0.1em',
            color: 'var(--primary)',
            marginLeft: '12px',
            whiteSpace: 'nowrap',
          }}
        >
          AMAIRI.STUDIO
        </Link>

        {/* Desktop Links */}
        <div className="nav-desktop-links" style={{ display: 'flex', gap: '2px' }}>
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.label}
                to={link.path}
                style={{
                  position: 'relative',
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  padding: '10px 18px',
                  borderRadius: '9999px',
                  color: isActive ? '#ffffff' : 'rgba(255,255,255,0.6)',
                  transition: 'color 300ms',
                }}
                onMouseEnter={(e) => {
                  if (!isActive) e.currentTarget.style.color = '#ffffff';
                }}
                onMouseLeave={(e) => {
                  if (!isActive) e.currentTarget.style.color = 'rgba(255,255,255,0.6)';
                }}
              >
                {isActive && (
                  <motion.div
                    layoutId="navbar-active-bg"
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'rgba(255, 255, 255, 0.12)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      boxShadow: '0 0 20px rgba(255, 255, 255, 0.05)',
                      borderRadius: '9999px',
                      zIndex: 0
                    }}
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span style={{ position: 'relative', zIndex: 1 }}>{link.label}</span>
              </Link>
            );
          })}
        </div>

        {/* CTA */}
        <Link
          to="/contact"
          className="nav-cta"
          style={{
            marginLeft: '12px',
            padding: '10px 24px',
            borderRadius: '9999px',
            background: 'linear-gradient(135deg, #ffffff, #d1d1d1)',
            color: '#000000',
            fontFamily: 'var(--font-body)',
            fontSize: '0.8rem',
            fontWeight: 800,
            transition: 'all 300ms',
            whiteSpace: 'nowrap',
            boxShadow: '0 4px 15px rgba(255,255,255,0.1)',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'scale(1.05)';
            e.currentTarget.style.boxShadow = '0 8px 25px rgba(255,255,255,0.2)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
            e.currentTarget.style.boxShadow = '0 4px 15px rgba(255,255,255,0.1)';
          }}
        >
          Start Project
        </Link>

        {/* Mobile Menu Button */}
        <button
          className="nav-mobile-btn"
          onClick={() => setMobileOpen(!mobileOpen)}
          style={{
            marginLeft: '8px',
            width: '40px',
            height: '40px',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: '9999px',
            background: mobileOpen ? 'var(--primary)' : 'rgba(255,255,255,0.12)',
            border: '1px solid rgba(255,255,255,0.15)',
            padding: 0,
            cursor: 'pointer',
            zIndex: 101
          }}
          aria-label="Toggle menu"
        >
          <div style={{ width: '20px', height: '14px', position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <motion.span 
              animate={mobileOpen ? { rotate: 45, y: 6, background: '#000' } : { rotate: 0, y: 0, background: 'var(--on-surface)' }}
              style={{ width: '100%', height: '2px', display: 'block', transformOrigin: 'center' }} 
            />
            <motion.span 
              animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
              style={{ width: '100%', height: '2px', background: 'var(--on-surface)', display: 'block' }} 
            />
            <motion.span 
              animate={mobileOpen ? { rotate: -45, y: -6, background: '#000' } : { rotate: 0, y: 0, background: 'var(--on-surface)' }}
              style={{ width: '100%', height: '2px', display: 'block', transformOrigin: 'center' }} 
            />
          </div>
        </button>
      </motion.nav>

      {/* CSS Overrides for Mobile */}
      <style>{`
        @media (max-width: 768px) {
          nav {
            width: calc(100% - 32px) !important;
            justify-content: space-between !important;
          }
          .nav-logo {
            font-size: 0.8rem !important;
            margin-right: 0 !important;
          }
          .nav-desktop-links, .nav-cta {
            display: none !important;
          }
          .nav-mobile-btn {
            display: flex !important;
          }
        }
        @media (min-width: 769px) {
          .nav-mobile-btn {
            display: none !important;
          }
          .mobile-bottom-nav {
            display: none !important;
          }
        }
      `}</style>


      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            animate={{ opacity: 1, backdropFilter: 'blur(20px)' }}
            exit={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            transition={{ duration: 0.4 }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 99,
              background: 'rgba(0, 0, 0, 0.95)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              justifyContent: 'center',
              padding: '80px 40px',
              gap: '32px',
            }}
          >
            {navLinks.map((link, i) => (
              <motion.div
                key={link.label}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * i, duration: 0.4, ease: "easeOut" }}
              >
                <Link
                  to={link.path}
                  onClick={() => setMobileOpen(false)}
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '3rem',
                    fontWeight: 600,
                    letterSpacing: '-0.02em',
                    color: location.pathname === link.path ? 'var(--primary)' : 'var(--on-surface)',
                  }}
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.4 }}
              style={{ marginTop: '20px', width: '100%' }}
            >
              <Link to="/contact" className="btn-chrome" style={{ width: '100%', padding: '20px' }}>
                Start Project
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ═══ Mobile Bottom Navigation Bar: Premium Glass Pill ═══ */}
      {isMobile && (
        <div
          className="mobile-bottom-nav"
          style={{
            position: 'fixed',
            bottom: '24px',
            left: '20px',
            right: '20px',
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-around',
            height: '64px',
            background: 'rgba(15, 15, 15, 0.4)',
            backdropFilter: 'blur(24px) saturate(160%)',
            WebkitBackdropFilter: 'blur(24px) saturate(160%)',
            borderRadius: '9999px',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderTop: '1px solid rgba(255, 255, 255, 0.15)',
            boxShadow: '0 20px 50px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.05)',
            padding: '0 12px',
          }}
        >
          {mobileBottomLinks.map((link) => {
            const isActive = link.path === '/contact' 
              ? location.pathname === '/contact'
              : link.path === '/' 
                ? location.pathname === '/' 
                : location.pathname.startsWith(link.path);
            
            return (
              <Link
                key={link.label}
                to={link.path}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '2px',
                  flex: 1,
                  height: '48px',
                  borderRadius: '9999px',
                  textDecoration: 'none',
                  transition: 'all 300ms ease',
                  position: 'relative',
                  zIndex: 1,
                }}
              >
                {isActive && (
                  <motion.div
                    layoutId="mobile-pill-active"
                    style={{
                      position: 'absolute',
                      inset: '4px',
                      background: 'rgba(255, 255, 255, 0.12)',
                      borderRadius: '9999px',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      zIndex: -1,
                    }}
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                  />
                )}
                
                <motion.span
                  className="material-icons-outlined"
                  animate={{ 
                    scale: isActive ? 1.1 : 1,
                    y: isActive ? -2 : 0 
                  }}
                  style={{
                    fontSize: '22px',
                    color: isActive ? '#ffffff' : 'rgba(255,255,255,0.4)',
                    textShadow: isActive ? '0 0 15px rgba(255,255,255,0.3)' : 'none',
                  }}
                >
                  {link.icon}
                </motion.span>
                
                <span
                  style={{
                    fontSize: '9px',
                    fontFamily: 'var(--font-body)',
                    fontWeight: isActive ? 700 : 500,
                    color: isActive ? '#ffffff' : 'rgba(255,255,255,0.3)',
                    letterSpacing: '0.03em',
                    textTransform: 'uppercase',
                  }}
                >
                  {link.label}
                </span>
              </Link>
            );
          })}
        </div>
      )}
    </>
  );
}
