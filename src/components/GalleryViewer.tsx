import { motion } from 'framer-motion';
import type { DesignSystemInfo } from '../data/projects';

export default function GalleryViewer({ images, designSystem }: { images: string[]; designSystem?: DesignSystemInfo }) {
  if (!images || images.length === 0) return null;

  const ds = designSystem || null;

  return (
    <section style={{ padding: '80px 0 160px', overflow: 'hidden' }}>
      <div className="container" style={{ position: 'relative' }}>

        <div style={{ textAlign: 'center', marginBottom: '80px' }}>
          <h3 className="headline-lg" style={{ color: 'var(--on-surface)' }}>Prototype Architecture</h3>
          <p className="body-lg" style={{ color: 'var(--on-surface-variant)', marginTop: '16px' }}>Mobile UI Case Study & Design System</p>
        </div>

        {/* Design System Specs */}
        {ds && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '40px',
            padding: '40px',
            background: 'var(--surface-high)',
            borderRadius: '24px',
            border: '1px solid rgba(255,255,255,0.05)',
            marginBottom: '100px'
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
                      boxShadow: `0 8px 24px ${c.hex}44`
                    }} />
                    <span style={{ fontSize: '10px', color: 'var(--on-surface-variant)', fontFamily: 'monospace', textAlign: 'center' }}>{c.hex}</span>
                    <span style={{ fontSize: '9px', color: 'var(--on-surface-variant)', opacity: 0.6, textAlign: 'center', maxWidth: '70px' }}>{c.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Typography */}
            <div>
              <h4 className="label-mono" style={{ color: ds.accentColor, marginBottom: '24px' }}>TYPOGRAPHY</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {ds.fonts.map((f) => (
                  <div key={f.name} style={{
                    padding: '16px',
                    background: 'rgba(255,255,255,0.03)',
                    borderRadius: '12px',
                    border: '1px solid rgba(255,255,255,0.04)',
                  }}>
                    <div style={{ fontSize: '18px', fontWeight: 600, color: 'var(--on-surface)' }}>{f.name}</div>
                    <div style={{ fontSize: '12px', color: 'var(--on-surface-variant)', marginTop: '4px' }}>{f.role}</div>
                    <div style={{ fontSize: '11px', color: ds.accentColor, opacity: 0.8, marginTop: '4px' }}>Weight: {f.weight}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* UI Philosophy */}
            <div>
              <h4 className="label-mono" style={{ color: ds.accentColor, marginBottom: '24px' }}>UI ARCHITECTURE</h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px', color: 'var(--on-surface-variant)', fontSize: '14px' }}>
                {ds.principles.map((p, i) => (
                  <li key={i} style={{ display: 'flex', gap: '8px' }}>
                    <span style={{ color: ds.accentColor }}>&#10022;</span> {p}
                  </li>
                ))}
              </ul>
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
        )}

        {/* Gallery Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '40px',
            alignItems: 'start'
          }}
        >
          {images.map((img, index) => {
            const isEven = index % 2 === 0;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.8, delay: index * 0.15, ease: [0.25, 1, 0.5, 1] }}
                style={{
                  marginTop: isEven ? '0px' : '80px',
                  borderRadius: '32px',
                  padding: '16px',
                  background: 'linear-gradient(145deg, rgba(255,255,255,0.05) 0%, rgba(0,0,0,0) 100%)',
                  border: '1px solid rgba(255,255,255,0.05)',
                  boxShadow: '0 40px 80px -20px rgba(0, 0, 0, 0.8)',
                }}
              >
                <div style={{
                  width: '100%',
                  borderRadius: '24px',
                  overflow: 'hidden',
                  background: '#000'
                }}>
                  <img
                    src={img}
                    alt={`Prototype screen ${index + 1}`}
                    loading="lazy"
                    style={{
                      width: '100%',
                      height: 'auto',
                      display: 'block'
                    }}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>

      <style>{`
        @media (max-width: 768px) {
          .gallery-viewer-container > div {
             margin-top: 0 !important;
          }
        }
      `}</style>
    </section>
  );
}
