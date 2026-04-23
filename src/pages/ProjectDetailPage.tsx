import { useRef } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshTransmissionMaterial, Environment, Icosahedron, Octahedron, Torus } from '@react-three/drei';
import * as THREE from 'three';
import { projects } from '../data/projects';
import type { DesignSystemInfo } from '../data/projects';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import FloatingShapes from '../components/FloatingShapes';
import { FadeIn, RevealText, AnimatedCounter } from '../components/AnimatedElements';
import IframeViewer from '../components/IframeViewer';
import GalleryViewer from '../components/GalleryViewer';

/* ─── 3D Shapes ─── */

function AmbientShape({ type }: { type: string }) {
  const ref = useRef<THREE.Mesh>(null!);
  useFrame((_state, delta) => {
    ref.current.rotation.x += delta * 0.15;
    ref.current.rotation.y += delta * 0.2;
  });

  const materialProps = {
    backside: true,
    samples: 16,
    thickness: 2,
    chromaticAberration: 0.05,
    anisotropy: 0.3,
    distortion: 0.5,
    distortionScale: 0.5,
    temporalDistortion: 0.2,
    color: "#f5f5f5",
    roughness: 0.1,
    clearcoat: 1
  };

  if (type === 'primary') {
    return (
      <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.8}>
        <Torus ref={ref as React.RefObject<THREE.Mesh>} args={[1, 0.5, 64, 128]} scale={1.8}>
          <MeshTransmissionMaterial {...materialProps} />
        </Torus>
      </Float>
    );
  } else if (type === 'secondary') {
    return (
      <Float speed={2} rotationIntensity={0.6} floatIntensity={1}>
        <Icosahedron ref={ref as React.RefObject<THREE.Mesh>} args={[1, 8]} scale={2}>
          <MeshTransmissionMaterial {...materialProps} />
        </Icosahedron>
      </Float>
    );
  } else {
    return (
      <Float speed={1.2} rotationIntensity={0.6} floatIntensity={0.5}>
        <Octahedron ref={ref as React.RefObject<THREE.Mesh>} args={[1, 4]} scale={2}>
          <MeshTransmissionMaterial {...materialProps} />
        </Octahedron>
      </Float>
    );
  }
}

/* ─── Design System Specs Component ─── */

function DesignSystemSpecs({ ds }: { ds: DesignSystemInfo }) {
  return (
    <FadeIn delay={0.3}>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '32px',
        padding: '40px',
        background: 'var(--surface-high)',
        borderRadius: '24px',
        border: '1px solid rgba(255,255,255,0.05)',
        marginTop: '64px',
      }}>
        {/* Colors */}
        <div>
          <h4 className="label-mono" style={{ color: ds.accentColor, marginBottom: '24px' }}>COLOR PALETTE</h4>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            {ds.colors.map((c) => (
              <div key={c.hex} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                <div style={{
                  width: '48px', height: '48px', borderRadius: '50%',
                  background: c.hex, border: '1px solid rgba(255,255,255,0.1)',
                  boxShadow: `0 8px 24px ${c.hex}44`,
                  transition: 'transform 300ms',
                }}
                onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.15)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                />
                <span style={{ fontSize: '10px', color: 'var(--on-surface-variant)', fontFamily: 'monospace', textAlign: 'center' }}>{c.hex}</span>
                <span style={{ fontSize: '9px', color: 'var(--on-surface-variant)', opacity: 0.6, textAlign: 'center', maxWidth: '70px' }}>{c.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Typography */}
        <div>
          <h4 className="label-mono" style={{ color: ds.accentColor, marginBottom: '24px' }}>TYPOGRAPHY</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {ds.fonts.map((f) => (
              <div key={f.name} style={{
                padding: '16px',
                background: 'rgba(255,255,255,0.03)',
                borderRadius: '12px',
                border: '1px solid rgba(255,255,255,0.04)',
              }}>
                <div style={{ fontSize: '18px', fontWeight: 600, color: 'var(--on-surface)', marginBottom: '4px' }}>{f.name}</div>
                <div style={{ fontSize: '12px', color: 'var(--on-surface-variant)', marginBottom: '4px' }}>{f.role}</div>
                <div style={{ fontSize: '11px', color: ds.accentColor, opacity: 0.8 }}>Weight: {f.weight}</div>
              </div>
            ))}
          </div>
        </div>

        {/* UI Architecture / Principles */}
        <div>
          <h4 className="label-mono" style={{ color: ds.accentColor, marginBottom: '24px' }}>UI ARCHITECTURE</h4>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px', color: 'var(--on-surface-variant)', fontSize: '14px' }}>
            {ds.principles.map((p, i) => (
              <li key={i} style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                <span style={{ color: ds.accentColor, flexShrink: 0, marginTop: '2px' }}>&#10022;</span> {p}
              </li>
            ))}
          </ul>

          {/* Extra details */}
          <div style={{ marginTop: '24px', padding: '16px', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.04)' }}>
            <div style={{ fontSize: '11px', color: 'var(--on-surface-variant)', marginBottom: '8px' }}>
              <span style={{ color: ds.accentColor }}>Border Radius:</span> {ds.borderRadius}
            </div>
            <div style={{ fontSize: '11px', color: 'var(--on-surface-variant)' }}>
              <span style={{ color: ds.accentColor }}>Spacing:</span> {ds.spacing}
            </div>
          </div>
        </div>
      </div>
    </FadeIn>
  );
}

export default function ProjectDetailPage() {
  const { id } = useParams();
  const project = projects.find((p) => p.id === id);

  if (!project) return <Navigate to="/work" />;

  return (
    <>
      <FloatingShapes />
      <div className="content-layer">
        <Navbar />

        {/* ═══ Hero Header ═══ */}
        <section style={{ paddingTop: '160px', paddingBottom: '80px', position: 'relative', zIndex: 10 }}>
          <div className="container">
            <FadeIn>
              <Link
                to="/work"
                className="btn-ghost"
                style={{ padding: '8px 16px', fontSize: '0.8rem', marginBottom: '40px' }}
              >
                <span className="material-icons-outlined" style={{ fontSize: '18px' }}>arrow_back</span>
                Back to Archives
              </Link>
            </FadeIn>

            <div className="project-detail-header" style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '80px', alignItems: 'start' }}>
              <div>
                <RevealText className="display-xl" delay={0.1}>{project.title}</RevealText>
                <FadeIn delay={0.6}>
                  <p className="headline-lg" style={{ marginTop: '24px', color: 'var(--on-surface-variant)' }}>
                    {project.subtitle}
                  </p>
                </FadeIn>
              </div>

              <FadeIn delay={0.8} style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                <div>
                  <h4 className="label-mono" style={{ marginBottom: '8px' }}>Client</h4>
                  <p className="body-lg font-medium" style={{ color: 'var(--on-surface)' }}>{project.client}</p>
                </div>
                <div>
                  <h4 className="label-mono" style={{ marginBottom: '8px' }}>Role</h4>
                  <p className="body-lg font-medium" style={{ color: 'var(--on-surface)' }}>{project.role}</p>
                </div>
                <div>
                  <h4 className="label-mono" style={{ marginBottom: '8px' }}>Platform</h4>
                  <p className="body-lg font-medium" style={{ color: 'var(--on-surface)' }}>{project.platform}</p>
                </div>
                {project.liveUrl && (
                  <div>
                     <h4 className="label-mono" style={{ marginBottom: '8px' }}>Live Site</h4>
                     <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--on-surface)', fontWeight: 500, borderBottom: '1px solid var(--on-surface)' }}>
                       Visit Project <span className="material-icons-outlined" style={{ fontSize: '18px' }}>arrow_outward</span>
                     </a>
                  </div>
                )}
              </FadeIn>
            </div>

            {/* Tags */}
            <FadeIn delay={1}>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '40px' }}>
                {project.tags.map((tag) => (
                  <span key={tag} className="chip">{tag}</span>
                ))}
              </div>
            </FadeIn>
          </div>
        </section>

        {/* ═══ Showcase Area (Interactive / Gallery / 3D) ═══ */}
        {project.gallery && project.gallery.length > 0 ? (
          <FadeIn delay={1}>
             <GalleryViewer images={project.gallery} designSystem={project.designSystem} />
          </FadeIn>
        ) : project.iframeUrl ? (
          <div className="container">
            <FadeIn delay={1}>
              <IframeViewer url={project.iframeUrl} codeSnippets={project.codeSnippets || []} />
            </FadeIn>
          </div>
        ) : (
          <section style={{ height: '700px', position: 'relative', background: 'var(--surface-container)', margin: '0 var(--space-6)', borderRadius: 'var(--radius-xl)', overflow: 'hidden' }}>
            <Canvas camera={{ position: [0, 0, 7], fov: 45 }} dpr={[1, 2]} gl={{ antialias: true, alpha: true }}>
              <Environment preset="studio" />
              <ambientLight intensity={0.5} />
              <directionalLight position={[5, 10, 5]} intensity={1.5} color="#ffffff" />
              <AmbientShape type={project.color} />
            </Canvas>
          </section>
        )}

        {/* ═══ Design System Specs (for web app projects without gallery) ═══ */}
        {project.designSystem && !(project.gallery && project.gallery.length > 0) && (
          <section style={{ padding: '80px 0 0' }}>
            <div className="container" style={{ maxWidth: '1100px', margin: '0 auto' }}>
              <FadeIn>
                <div style={{ textAlign: 'center', marginBottom: '16px' }}>
                  <h3 className="headline-lg" style={{ color: 'var(--on-surface)' }}>Design System</h3>
                  <p className="body-lg" style={{ color: 'var(--on-surface-variant)', marginTop: '16px' }}>Color palette, typography, and architectural principles</p>
                </div>
              </FadeIn>
              <DesignSystemSpecs ds={project.designSystem} />
            </div>
          </section>
        )}

        {/* ═══ Details ═══ */}
        <section style={{ padding: '160px 0' }}>
          <div className="container" style={{ maxWidth: '900px', margin: '0 auto' }}>
            <FadeIn>
              <h3 className="headline-lg" style={{ marginBottom: '32px' }}>The Challenge</h3>
              <p className="body-xl" style={{ marginBottom: '80px' }}>{project.challenge}</p>
            </FadeIn>

            <FadeIn delay={0.2}>
              <h3 className="headline-lg" style={{ marginBottom: '32px' }}>The Solution</h3>
              <p className="body-xl" style={{ marginBottom: '80px' }}>{project.solution}</p>
            </FadeIn>

            {/* Stats */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '40px', marginTop: '64px' }}>
              {project.stats.map((stat, i) => (
                <FadeIn key={i} delay={0.4 + i * 0.1}>
                  <div style={{ padding: '40px 32px', background: 'var(--surface-low)', borderRadius: 'var(--radius-lg)', borderLeft: '2px solid var(--on-surface)' }}>
                    <h4 className="display-lg" style={{ marginBottom: '16px', color: 'var(--on-surface)' }}>
                      <AnimatedCounter value={stat.label} />
                    </h4>
                    <p className="body-sm">{stat.description}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ Next Project ═══ */}
        <section style={{ padding: '120px 0', textAlign: 'center', background: 'var(--surface-low)', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
           <FadeIn>
             <p className="label-mono" style={{ marginBottom: '24px' }}>UP NEXT</p>
             <Link to="/work" className="display-lg" style={{ borderBottom: '2px solid var(--on-surface)' }}>
                Return to Gallery
             </Link>
           </FadeIn>
        </section>

        <Footer />
      </div>

      {/* Responsive adjustments */}
      <style>{`
        @media (max-width: 992px) {
          .project-detail-header {
            grid-template-columns: 1fr !important;
            gap: 48px !important;
          }
        }
        @media (max-width: 768px) {
          .project-detail-header {
            gap: 32px !important;
          }
        }
      `}</style>
    </>
  );
}
