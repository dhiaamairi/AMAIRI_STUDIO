import { motion } from 'framer-motion';
import { useState } from 'react';
import { FadeIn, MagneticButton, GlassIcon } from '../components/AnimatedElements';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';

const specializations = [
  {
    id: 'web',
    icon: 'language',
    title: 'Web Design & Development',
    duration: '4-8 Weeks',
    tagline: 'Precision-engineered digital stages.',
    steps: [
      { name: 'Discovery', detail: 'Strategy, UI/UX audit, and brand alignment.' },
      { name: 'Wireframing', detail: 'Mapping the logic and architectural flow.' },
      { name: 'UI Design', detail: 'High-fidelity visual crafting and assets.' },
      { name: 'Development', detail: 'Next.js engineering and WebGL integration.' },
      { name: 'QA & Launch', detail: 'Stress testing and global deployment.' }
    ],
    deliverables: ['Responsive Website', 'CMS Integration', 'SEO Foundation']
  },
  {
    id: 'apps',
    icon: 'phone_iphone',
    title: 'Web & Mobile Apps',
    duration: '8-14 Weeks',
    tagline: 'High-performance interactive ecosystems.',
    steps: [
      { name: 'Architecture', detail: 'Data structure and API logic definition.' },
      { name: 'Logic Flow', detail: 'User journey mapping and state management.' },
      { name: 'System Build', detail: 'Frontend & backend infrastructure setup.' },
      { name: 'Integration', detail: 'Third-party APIs and custom services.' },
      { name: 'Beta Launch', detail: 'Closed testing and final refinements.' }
    ],
    deliverables: ['Web/PWA/Cross-Platform App', 'Management Dashboard', 'API Suite']
  },
  {
    id: '3d',
    icon: 'view_in_ar',
    title: '3D & Spatial Design',
    duration: '2-6 Weeks',
    tagline: 'Immersive digital depth and motion.',
    steps: [
      { name: 'Concept', detail: 'Moodboarding and spatial logic design.' },
      { name: 'Modeling', detail: 'Crafting high-fidelity 3D assets & orbs.' },
      { name: 'Shaders', detail: 'Applying liquid chrome and obsidian textures.' },
      { name: 'Interaction', detail: 'Coding 3D physics and user triggers.' },
      { name: 'Integration', detail: 'Porting assets into the web environment.' }
    ],
    deliverables: ['Custom 3D Assets', 'Interactive Environments', 'Motion Triggers']
  },
  {
    id: 'growth',
    icon: 'trending_up',
    title: 'Ads & Social Content',
    duration: '1-3 Weeks',
    tagline: 'Viral-optimized cinematic activation.',
    steps: [
      { name: 'Core Strategy', detail: 'Market trend analysis and hook creation.' },
      { name: 'Production', detail: 'High-end cinematography and asset capture.' },
      { name: 'Post-Production', detail: 'Editing, VFX, and sound design.' },
      { name: 'Activation', detail: 'Ad campaign setup and content drops.' }
    ],
    deliverables: ['Campaign Assets', 'Social Pipeline', 'Analytics Setup']
  },
  {
    id: 'brand',
    icon: 'diamond',
    title: 'Brand Identity',
    duration: '3-5 Weeks',
    tagline: 'Defining the visual gravity of your business.',
    steps: [
      { name: 'Audit', detail: 'Competitor analysis and market positioning.' },
      { name: 'Visual Grammar', detail: 'Logo, typography, and color systems.' },
      { name: 'Guidelines', detail: 'Comprehensive digital brand manual.' },
      { name: 'Asset Gen', detail: 'Stationery, social kits, and templates.' }
    ],
    deliverables: ['Brand Manual', 'Vector Mastery', 'Visual Language']
  }
];

export default function ProcessPage() {
  const [activeTab, setActiveTab] = useState('web');
  
  const scrollToSection = (id: string) => {
    setActiveTab(id);
    const element = document.getElementById(id);
    if (element) {
      const offset = 100; // Account for sticky nav
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: 'smooth'
      });
    }
  };

  return (
    <main style={{ background: 'var(--surface)', minHeight: '100vh' }}>
      <Navbar />
      {/* Hero Section */}
      <section style={{ height: '70vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 50%, rgba(0, 241, 254, 0.08) 0%, transparent 70%)', zIndex: 0 }} />
        <div className="container" style={{ textAlign: 'center', zIndex: 1 }}>
          <FadeIn>
            <span className="label-mono" style={{ color: 'var(--primary)', marginBottom: '24px', display: 'block' }}>OUR BLUEPRINT</span>
            <h1 className="display-xl" style={{ marginBottom: '32px' }}>
              The Science of <br />
              <span className="text-chrome">Digital Craft.</span>
            </h1>
            <p className="body-lg" style={{ maxWidth: '600px', margin: '0 auto', opacity: 0.7 }}>
              Precision engineering applied to every pixel. From tactical solo services to full digital growth ecosystems.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Engagement Flexibility Section */}
      <section style={{ padding: '80px 0', borderTop: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)', background: 'rgba(255,255,255,0.01)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' }}>
             <FadeIn direction="left">
               <div style={{ padding: '40px', borderRadius: 'var(--radius-xl)', background: 'var(--surface-container)', border: '1px solid rgba(255,255,255,0.05)' }}>
                 <span className="label-mono" style={{ color: 'var(--primary)' }}>SOLO SERVICE</span>
                 <h3 className="title-lg" style={{ marginTop: '16px', marginBottom: '16px' }}>Targeted Precision.</h3>
                 <p className="body-sm" style={{ opacity: 0.6 }}>Order any specialization individually. Ideal for businesses looking to solve a specific tactical friction or upgrade a single component of their digital stack.</p>
               </div>
             </FadeIn>
             <FadeIn direction="right">
               <div style={{ padding: '40px', borderRadius: 'var(--radius-xl)', background: 'rgba(0, 241, 254, 0.03)', border: '1px solid var(--primary)' }}>
                 <span className="label-mono" style={{ color: 'var(--primary)' }}>FULL ECOSYSTEM</span>
                 <h3 className="title-lg" style={{ marginTop: '16px', marginBottom: '16px' }}>Exponential Growth.</h3>
                 <p className="body-sm" style={{ opacity: 0.6 }}>The complete Amairi pipeline. We integrate Branding, 3D, Web, and Ads into a unified growth engine. One vision, limitless performance.</p>
               </div>
             </FadeIn>
          </div>
        </div>
      </section>

      {/* Internal Transition Navigation Bar */}
      <nav style={{ 
        position: 'sticky', 
        top: '80px', 
        zIndex: 50, 
        padding: '20px 0', 
        background: 'rgba(10, 10, 10, 0.8)', 
        backdropFilter: 'blur(24px)',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
        boxShadow: '0 4px 30px rgba(0,0,0,0.5)'
      }}>
        <div className="container no-scrollbar" style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '4px', justifyContent: 'center' }}>
          {specializations.map((spec) => {
            const labels: { [key: string]: string } = {
              web: 'Web',
              apps: 'Apps',
              '3d': '3D',
              growth: 'Growth',
              brand: 'Brand'
            };
            const label = labels[spec.id];
            
            return (
              <button
                key={spec.id}
                onClick={() => scrollToSection(spec.id)}
                style={{
                  padding: '10px 24px',
                  borderRadius: '999px',
                  background: activeTab === spec.id ? 'var(--primary)' : 'rgba(255,255,255,0.05)',
                  color: activeTab === spec.id ? 'var(--on-primary)' : 'rgba(255,255,255,0.5)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  border: 'none',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  transition: 'all 300ms cubic-bezier(0.4, 0, 0.2, 1)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
              >
                <span className="material-icons-outlined" style={{ fontSize: '1.1rem', marginBottom: '-2px', textShadow: activeTab === spec.id ? '0 0 10px rgba(0,0,0,0.5)' : 'none' }}>
                  {spec.icon}
                </span>
                {label.toUpperCase()}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Specializations Blocks */}
      <section style={{ padding: '120px 0' }}>
        <div className="container">
          <div style={{ display: 'grid', gap: '140px' }}>
            {specializations.map((spec, index) => (
              <div key={spec.id} id={spec.id}>
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "0px" }}
                  transition={{ duration: 0.8 }}
                  style={{
                    padding: '80px 60px',
                    borderRadius: 'var(--radius-xl)',
                    background: 'var(--surface-container)',
                    border: '1px solid rgba(255,255,255,0.05)',
                    position: 'relative',
                    overflow: 'hidden',
                    boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
                    backdropFilter: 'blur(10px)'
                  }}
                >
                  {/* Atmospheric Glow */}
                  <div style={{ position: 'absolute', top: '-20%', right: '-10%', width: '60%', height: '60%', background: 'radial-gradient(circle, rgba(0,241,254,0.06) 0%, transparent 60%)', zIndex: 0, filter: 'blur(40px)' }} />
                  
                  {/* Icon Graphic */}
                  <div style={{ position: 'absolute', top: '40px', right: '40px', opacity: 0.1, zIndex: 0 }}>
                    <span className="material-icons" style={{ fontSize: '12rem', color: 'var(--primary)' }}>{spec.icon}</span>
                  </div>

                  {/* Header */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '32px', marginBottom: '80px', position: 'relative', zIndex: 1 }}>
                    <div style={{ maxWidth: '500px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                        <GlassIcon icon={spec.icon} size="2rem" color="var(--primary)" accentColor="#00f1fe" />
                        <span className="label-mono" style={{ color: 'var(--primary)', opacity: 0.7 }}>
                          {spec.id.toUpperCase()} // STRATEGY // {spec.duration.toUpperCase()}
                        </span>
                      </div>
                      <h2 className="display-sm">{spec.title}</h2>
                      <p className="body-md" style={{ opacity: 0.7, lineHeight: 1.8 }}>{spec.tagline}</p>
                    </div>
                    
                    <div style={{ textAlign: 'right' }}>
                      <span className="label-mono" style={{ opacity: 0.3, fontSize: '0.7rem' }}>CORE DELIVERABLES</span>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'flex-end', marginTop: '16px' }}>
                        {spec.deliverables.map(d => (
                          <span key={d} style={{ fontSize: '0.65rem', padding: '6px 16px', borderRadius: '999px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'var(--primary)' }}>
                            {d}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Steps Grid - Enhanced Refraction */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px', position: 'relative', zIndex: 1 }}>
                    {spec.steps.map((step, idx) => (
                      <motion.div 
                        key={step.name} 
                        whileHover={{ y: -5, background: 'rgba(255,255,255,0.04)' }}
                        style={{ 
                          padding: '32px', 
                          background: 'rgba(255,255,255,0.015)', 
                          borderRadius: 'var(--radius-lg)',
                          border: '1px solid rgba(255,255,255,0.05)',
                          backdropFilter: 'blur(12px)',
                          boxShadow: 'inset 0 0 20px rgba(255,255,255,0.01)',
                          transition: 'all 400ms cubic-bezier(0.16, 1, 0.3, 1)'
                        }}
                      >
                        <span className="label-mono" style={{ color: 'var(--primary)', display: 'block', marginBottom: '12px', fontSize: '0.7rem' }}>
                          PHASE 0{idx + 1}
                        </span>
                        <h4 className="title-md" style={{ marginBottom: '16px', letterSpacing: '0.05em' }}>{step.name}</h4>
                        <p className="body-xs" style={{ opacity: 0.5, lineHeight: 1.7 }}>{step.detail}</p>
                      </motion.div>
                    ))}
                  </div>

                  {/* Decorative Ghost Number */}
                  <div style={{ position: 'absolute', bottom: '-40px', right: '40px', fontSize: '15rem', fontWeight: 900, color: 'white', opacity: 0.02, pointerEvents: 'none', fontFamily: 'var(--font-display)' }}>
                    0{index + 1}
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section style={{ padding: '160px 0', textAlign: 'center' }}>
        <div className="container">
          <FadeIn>
            <h2 className="display-md" style={{ marginBottom: '48px' }}>Ecosystem or Solo? <br /> Let's architect your era.</h2>
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <MagneticButton>
                <a href="#contact" className="btn-chrome" style={{ padding: '24px 60px', fontSize: '1rem' }}>
                  CONFIGURE PROJECT
                </a>
              </MagneticButton>
            </div>
          </FadeIn>
        </div>
      </section>

      <Footer />
      
      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </main>
  );
}
