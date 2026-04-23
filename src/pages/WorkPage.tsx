import { projects } from '../data/projects';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import FloatingShapes from '../components/FloatingShapes';
import ProjectCard from '../components/ProjectCard';
import { RevealText, FadeIn, StaggerContainer } from '../components/AnimatedElements';

export default function WorkPage() {
  return (
    <>
      <FloatingShapes />
      <div className="content-layer">
        <Navbar />

        {/* ═══ Page Header ═══ */}
        <section
          style={{
            paddingTop: '200px',
            paddingBottom: '120px',
            position: 'relative',
          }}
        >
          <div className="container" style={{ position: 'relative', zIndex: 2 }}>
            <FadeIn>
              <p className="label-mono" style={{ marginBottom: '24px' }}>
                ARCHIVE
              </p>
            </FadeIn>

            <RevealText className="display-xl" delay={0.2}>
              Digital Explorations.
            </RevealText>

            <FadeIn delay={0.8}>
              <p
                className="body-xl"
                style={{
                  maxWidth: '720px',
                  marginTop: '40px',
                }}
              >
                A curated collection of digital experiences, exploring the
                intersection of brutalist geometry and fluid interactions.
              </p>
            </FadeIn>
          </div>
        </section>

        {/* ═══ Projects Gallery ═══ */}
        <section
          style={{
            background: 'var(--surface-low)',
            padding: '120px 0',
            borderTop: '1px solid rgba(255,255,255,0.05)',
          }}
        >
          <div className="container">
            <StaggerContainer style={{ display: 'flex', flexDirection: 'column', gap: '80px' }}>
              {projects.map((project, i) => (
                <ProjectCard key={project.id} project={project} index={i} />
              ))}
            </StaggerContainer>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}
