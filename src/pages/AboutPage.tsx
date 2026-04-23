import { useRef } from 'react';
import { useInView, motion } from 'framer-motion';
import { RevealText, FadeIn, StaggerContainer, StaggerItem, TypewriterCycle, GlassIcon } from '../components/AnimatedElements';
import { teamMembers, capabilities, type TeamMember } from '../data/team';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import FloatingShapes from '../components/FloatingShapes';



export default function AboutPage() {
  return (
    <>
      <FloatingShapes />
      <div className="content-layer">
        <Navbar />

        {/* ═══ Header ═══ */}
        <section style={{ paddingTop: '200px', paddingBottom: '120px' }}>
          <div className="container" style={{ textAlign: 'center' }}>
            <FadeIn>
              <div style={{ display: 'inline-block', marginBottom: '24px' }}>
                <span className="label-mono">THE STUDIO</span>
              </div>
            </FadeIn>
            <RevealText className="display-lg">THE ARCHITECTS OF DIGITAL AMAIRI.</RevealText>
            <FadeIn delay={0.6}>
              <p className="body-lg" style={{ maxWidth: '720px', margin: '40px auto 0', lineHeight: 1.8 }}>
                We are a collective of designers, engineers, and digital artists dedicated to crafting immersive experiences that transcend the screen. We don't just build interfaces; we architect digital spaces.
              </p>
            </FadeIn>
          </div>
        </section>

        {/* ═══ Team Section ═══ */}
        <section style={{ padding: '120px 0', background: 'var(--surface-low)', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
          <div className="container">
            <FadeIn>
              <h2 className="headline-lg" style={{ marginBottom: '80px' }}>Our Minds.</h2>
            </FadeIn>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '32px' }}>
              {teamMembers.map((member, idx) => (
                <TeamMemberCard key={member.id} member={member} idx={idx} />
              ))}
            </div>
            
            {/* Join team CTA */}
            <FadeIn delay={0.6}>
               <div style={{ 
                 marginTop: '120px', 
                 padding: '100px 40px', 
                 position: 'relative',
                 textAlign: 'center', 
                 display: 'flex', 
                 flexDirection: 'column', 
                 alignItems: 'center',
                 overflow: 'visible'
               }}>
                 {/* Massive Nebula Glow behind the section */}
                 <div style={{
                   position: 'absolute',
                   top: '50%',
                   left: '50%',
                   transform: 'translate(-50%, -50%)',
                   width: '800px',
                   height: '600px',
                   background: 'radial-gradient(ellipse, rgba(0, 241, 254, 0.08) 0%, transparent 70%)',
                   pointerEvents: 'none',
                   zIndex: 0
                 }} />

                 <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                   <GlassIcon icon="auto_awesome" variant="hero" accentColor="#00f1fe" />
                   <h3 className="display-sm" style={{ marginBottom: '24px', marginTop: '40px' }}>Join the Amairi</h3>
                   <p className="body-lg" style={{ marginBottom: '48px', maxWidth: '500px', opacity: 0.8, lineHeight: 1.8 }}>
                     We are constantly seeking visionary minds to push the boundaries of digital reality. 
                     Join our collective and architect the future of the web.
                   </p>
                   <button className="btn-chrome" style={{ padding: '18px 48px' }}>View Open Roles</button>
                 </div>
               </div>
            </FadeIn>
          </div>
        </section>

        {/* ═══ Capabilities Section ═══ */}
        <section id="capabilities" style={{ padding: '160px 0' }}>
          <div className="container">
            <FadeIn>
              <h2 className="headline-lg" style={{ marginBottom: '32px' }}>Capabilities.</h2>
              <p className="body-xl" style={{ maxWidth: '800px', marginBottom: '80px' }}>
                Our process is driven by tension—balancing stark minimalism with high-fidelity sensory feedback.
              </p>
            </FadeIn>

            <StaggerContainer stagger={0.1} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '32px' }}>
              {capabilities.map((cap, i) => (
                <StaggerItem key={cap.title}>
                  <div style={{ 
                    padding: '48px 40px', 
                    borderRadius: 'var(--radius-xl)', 
                    height: '100%', 
                    background: 'var(--surface-container-low)', 
                    border: '1px solid rgba(255,255,255,0.03)', 
                    display: 'flex', 
                    flexDirection: 'column', 
                    alignItems: 'center',
                    textAlign: 'center',
                    transition: 'all 0.4s ease'
                  }}>
                    <GlassIcon 
                      icon={cap.icon} 
                      accentColor={['#00f1fe', '#ff007a', '#775a19', '#9d00ff', '#00ffaa', '#ffaa00'][i % 6]} 
                      size="32px"
                      variant="card"
                    />
                    <h3 className="title-lg" style={{ marginBottom: '16px', marginTop: '24px' }}>{cap.title}</h3>
                    <p className="body-sm" style={{ opacity: 0.7, lineHeight: 1.6 }}>{cap.description}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}

function TeamMemberCard({ member, idx }: { member: TeamMember, idx: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { margin: "100px", once: false });
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

  return (
    <FadeIn delay={0.2 + idx * 0.1}>
      <motion.div 
        ref={ref}
        whileHover={{ scale: 1.02, y: -8, boxShadow: '0 20px 40px rgba(0,0,0,0.5), inset 0 0 0 1px rgba(255,255,255,0.1)' }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        style={{ 
          position: 'relative', 
          borderRadius: 'var(--radius-xl)', 
          overflow: 'hidden', 
          height: isMobile ? '480px' : '560px',
          border: '1px solid rgba(255,255,255,0.03)',
          background: 'var(--surface-container)'
        }}
      >
        {/* Lazy Loaded Cinematic Video Background */}
        {isInView ? (
          <video 
            src={member.videoUrl} 
            autoPlay 
            loop 
            muted 
            playsInline 
            preload="auto"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'grayscale(70%) contrast(120%) brightness(50%)',
              zIndex: 0
            }} 
          />
        ) : (
          <div style={{
            position: 'absolute',
            inset: 0,
            background: 'var(--surface-container-high)',
            zIndex: 0
          }} />
        )}
        
        {/* Shadow Gradient Overlay */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.4) 50%, transparent 100%)',
          zIndex: 1
        }} />

        {/* Member Details */}
        <div style={{ 
          position: 'relative', 
          zIndex: 2, 
          padding: isMobile ? '32px 24px' : '40px', 
          height: '100%', 
          display: 'flex', 
          flexDirection: 'column', 
          justifyContent: 'flex-end' 
        }}>
          <h3 style={{ 
            marginBottom: '4px', 
            color: 'var(--on-surface)', 
            fontSize: isMobile ? '1.5rem' : '2.5rem', 
            fontFamily: 'var(--font-display)', 
            fontWeight: 600, 
            letterSpacing: '-0.02em',
            lineHeight: 1 
          }}>
            {member.name}
          </h3>
          <p className="label-mono" style={{ 
            marginBottom: isMobile ? '12px' : '20px', 
            color: 'var(--primary)', 
            letterSpacing: '0.15em',
            fontSize: isMobile ? '0.6rem' : '0.75rem'
          }}>
            {member.role}
          </p>
          <p className="body-sm" style={{ 
            marginBottom: isMobile ? '16px' : '24px', 
            color: 'rgba(255,255,255,0.7)', 
            lineHeight: 1.5,
            fontSize: isMobile ? '0.75rem' : '0.875rem',
            maxWidth: '100%'
          }}>
            {member.description}
          </p>
          <div className="label-mono" style={{ 
            fontSize: isMobile ? '0.6rem' : '0.875rem', 
            letterSpacing: '0.05em', 
            display: 'flex', 
            flexDirection: isMobile ? 'column' : 'row',
            alignItems: isMobile ? 'flex-start' : 'center',
            gap: isMobile ? '4px' : '0',
            opacity: 0.9
          }}>
             <span style={{ opacity: 0.5, marginRight: '8px', color: 'var(--on-surface)', whiteSpace: 'nowrap' }}>SPECIALTY //</span> 
             <div style={{ color: 'var(--primary)', fontWeight: 600 }}>
                <TypewriterCycle className="text-color-cycle" words={member.skills} typingSpeed={80} deletingSpeed={40} delayBetween={2500} />
             </div>
          </div>
        </div>
      </motion.div>
    </FadeIn>
  );
}
