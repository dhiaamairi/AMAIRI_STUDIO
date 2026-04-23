import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

interface IframeViewerProps {
  url: string;
  codeSnippets: string[];
}

export default function IframeViewer({ url, codeSnippets }: IframeViewerProps) {
  const [logs, setLogs] = useState<string[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [isMobile, setIsMobile] = useState(typeof window !== 'undefined' ? window.innerWidth < 992 : false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 992);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Auto-scrolling terminal logs
  useEffect(() => {
    // Generate gibberish hex strings for authentic console look
    const randomHex = () => Math.floor(Math.random() * 16777215).toString(16).padEnd(6, '0');
    const randomTime = () => new Date().toISOString().substring(11, 23);

    const generateLog = () => {
      const isSystemLog = Math.random() > 0.7; // 30% chance for a real snippet, 70% for system chatter
      if (isSystemLog && codeSnippets.length > 0) {
        const snippet = codeSnippets[Math.floor(Math.random() * codeSnippets.length)];
        return `[${randomTime()}] ${snippet}`;
      } else {
        const hash = `0x${randomHex().toUpperCase()}${randomHex().toUpperCase()}`;
        return `[${randomTime()}] MemAdd[${hash}] -> Stream Chunk Allocated.`;
      }
    };

    // Initial fill
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLogs(Array.from({ length: 15 }, generateLog));

    // Determine speed based on hover
    const intervalSpeed = isHovering ? 150 : 800; // Faster when hovering/active

    const interval = setInterval(() => {
      setLogs((prev) => {
        const nextLogs = [...prev, generateLog()];
        // Keep only the last 30 logs to avoid memory bloat
        return nextLogs.slice(-30);
      });
    }, intervalSpeed);

    return () => clearInterval(interval);
  }, [isHovering, codeSnippets]);

  // Keep terminal scrolled to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div 
      style={{
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        margin: '64px 0',
      }}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      <div 
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '12px 24px',
          background: 'var(--surface-high)',
          borderTopLeftRadius: 'var(--radius-lg)',
          borderTopRightRadius: 'var(--radius-lg)',
          border: '1px solid rgba(255,255,255,0.05)',
          borderBottom: 'none',
        }}
      >
        <div style={{ display: 'flex', gap: '8px' }}>
          <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ff5f56' }} />
          <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ffbd2e' }} />
          <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#27c93f' }} />
        </div>
        <div className="label-mono" style={{ fontSize: '0.75rem', color: 'var(--on-surface-variant)' }}>
          Simulation Environment // Active
        </div>
      </div>

      <div 
        className="iframe-viewer-container"
        style={{
          display: 'flex',
          flexDirection: 'row',
          height: '80vh',
          minHeight: '600px',
          border: '1px solid rgba(255,255,255,0.05)',
          borderBottomLeftRadius: 'var(--radius-lg)',
          borderBottomRightRadius: 'var(--radius-lg)',
          overflow: 'hidden',
          background: 'var(--surface-container)',
        }}
      >
        {/* Terminal Side Container */}
        <div 
          className="terminal-side-container"
          style={{
            width: '320px',
            background: 'rgba(0, 0, 0, 0.4)', // Dimmer, more obsidian background
            borderRight: '1px solid rgba(255,255,255,0.03)',
            padding: '24px',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <div style={{ marginBottom: '24px', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '16px' }}>
             <h4 className="label-mono" style={{ color: 'var(--primary)', letterSpacing: '0.1em' }}>TERMINAL / LOGS</h4>
             <p style={{ fontSize: '0.75rem', color: 'var(--on-surface-variant)', marginTop: '8px', lineHeight: 1.4 }}>
               Live data stream mimicking user interaction payloads.
             </p>
          </div>
          <div 
            ref={scrollRef}
            style={{
              flex: 1,
              overflowY: 'hidden', // Hides scrollbar
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-start',
            }}
          >
            {logs.map((log, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                style={{
                  fontFamily: 'monospace',
                  fontSize: '0.75rem',
                  lineHeight: '1.6',
                  color: log.includes('OK') || log.includes('✅') || log.includes('NOMINAL') 
                    ? '#27c93f' 
                    : log.includes('->') 
                    ? 'var(--on-surface-variant)' 
                    : 'var(--on-surface)',
                  marginBottom: '8px',
                  wordBreak: 'break-all'
                }}
              >
                {log}
              </motion.div>
            ))}
          </div>
          {/* Fading bottom edge */}
          <div 
            style={{
               position: 'absolute',
               bottom: 0,
               left: 0,
               width: '320px',
               height: '100px',
               background: 'linear-gradient(to bottom, transparent, rgba(10,10,10,1))',
               pointerEvents: 'none'
            }}
          />
        </div>

        {/* Iframe Container */}
        <div style={{ flex: 1, position: 'relative', background: '#000' }}>
          {isMobile ? (
            <div style={{ padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyItems: 'center', justifyContent: 'center', height: '100%', textAlign: 'center', background: 'radial-gradient(circle at center, rgba(0,241,254,0.08), transparent)' }}>
               <span className="material-icons" style={{ fontSize: '48px', color: 'var(--primary)', marginBottom: '24px' }}>smartphone</span>
               <h3 className="headline-sm" style={{ marginBottom: '16px' }}>Mobile Environment</h3>
               <p className="body-sm" style={{ color: 'var(--on-surface-variant)', marginBottom: '32px', maxWidth: '300px', lineHeight: 1.6 }}>
                 Due to viewport constraints, interactive web simulations open in a dedicated native tab on mobile devices.
               </p>
               <a 
                 href={url} 
                 target="_blank" 
                 rel="noopener noreferrer"
                 style={{
                   padding: '16px 32px',
                   background: 'var(--primary)',
                   color: 'var(--on-primary)',
                   borderRadius: '999px',
                   fontFamily: 'var(--font-body)',
                   fontWeight: 700,
                   fontSize: '1rem',
                   display: 'inline-flex',
                   alignItems: 'center',
                   gap: '12px',
                   textDecoration: 'none',
                   boxShadow: '0 0 30px rgba(0,241,254,0.3)'
                 }}
               >
                 Launch Simulator
                 <span className="material-icons-outlined">open_in_new</span>
               </a>
            </div>
          ) : (
            <iframe 
              src={url} 
              title="Project Interactive Preview"
              style={{
                width: '100%',
                height: '100%',
                border: 'none',
                background: '#fff' // Many sites assume white bkgd if not set
              }}
              loading="lazy"
            />
          )}
        </div>
      </div>
      
      {/* Responsive adjustments */}
      <style>{`
        @media (max-width: 992px) {
           .iframe-viewer-container {
              flex-direction: column-reverse !important;
           }
           .terminal-side-container {
              width: 100% !important;
              height: 250px !important;
              border-right: none !important;
              border-top: 1px solid rgba(255,255,255,0.03) !important;
           }
        }
      `}</style>
    </div>
  );
}
