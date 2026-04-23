import { motion, AnimatePresence } from 'framer-motion';

// ─── Islamic Star SVG ──────────────────────────────────────────────────────────
function IslamicStar({ size = 48, className = '' }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" className={className}>
      {/* Crescent */}
      <path
        d="M50 8 A32 32 0 1 1 18 50 A22 22 0 1 0 50 8 Z"
        fill="currentColor"
        transform="rotate(-30, 50, 50)"
      />
      {/* 5-pointed star */}
      <polygon
        points="62,32 65,43 77,43 67,50 71,62 62,55 53,62 57,50 47,43 59,43"
        fill="currentColor"
      />
    </svg>
  );
}

// ─── Full-page loading screen ──────────────────────────────────────────────────
interface PageLoaderProps {
  isVisible: boolean;
}

export function PageLoader({ isVisible }: PageLoaderProps) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[500] flex flex-col items-center justify-center bg-[#060606] overflow-hidden"
        >
          {/* Ambient glow */}
          <motion.div
            animate={{ scale: [1, 1.4, 1], opacity: [0.15, 0.35, 0.15] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute w-[500px] h-[500px] rounded-full"
            style={{ background: 'radial-gradient(circle, rgba(193,18,31,0.3) 0%, transparent 70%)' }}
          />

          {/* Orbiting ring */}
          <div className="relative w-28 h-28 mb-8">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 rounded-full border border-primary/30"
              style={{ borderTopColor: '#C1121F', borderWidth: 2 }}
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-3 rounded-full border border-white/10"
              style={{ borderRightColor: 'rgba(193,18,31,0.5)', borderWidth: 1.5 }}
            />

            {/* Islamic star in center */}
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                animate={{ scale: [0.95, 1.05, 0.95] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                className="text-primary"
              >
                <IslamicStar size={52} className="text-primary drop-shadow-[0_0_12px_rgba(193,18,31,0.7)]" />
              </motion.div>
            </div>
          </div>

          {/* Brand text */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-center mb-6"
          >
            <div className="font-display text-2xl sm:text-3xl">
              <span className="text-white">L'ESCALE </span>
              <span className="text-primary">DE BERCY</span>
            </div>
            <p className="text-white/30 text-[10px] tracking-[0.3em] uppercase mt-1">
              Halal · Paris · Depuis 2005
            </p>
          </motion.div>

          {/* Progress bar */}
          <div className="w-40 h-0.5 bg-white/8 rounded-full overflow-hidden">
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: '100%' }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              className="h-full w-1/2 bg-gradient-to-r from-transparent via-primary to-transparent rounded-full"
            />
          </div>

          <motion.p
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 1.8, repeat: Infinity }}
            className="text-white/25 text-xs mt-4 tracking-widest uppercase"
          >
            Chargement…
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ─── Skeleton card (for menu items) ───────────────────────────────────────────
export function SkeletonCard() {
  return (
    <div className="rounded-2xl overflow-hidden bg-[#111] border border-white/5">
      {/* Image placeholder */}
      <div className="relative h-44 sm:h-52 bg-[#1a1a1a] overflow-hidden">
        <motion.div
          animate={{ x: ['-100%', '100%'] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut', repeatDelay: 0.3 }}
          className="absolute inset-0 w-1/2"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.04), transparent)' }}
        />
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        {/* Category pill */}
        <div className="w-20 h-3 rounded-full bg-white/8 overflow-hidden relative">
          <motion.div animate={{ x: ['-100%', '100%'] }} transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut', delay: 0.1 }}
            className="absolute inset-0 w-1/2" style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.06), transparent)' }} />
        </div>
        {/* Name */}
        <div className="w-3/4 h-5 rounded-lg bg-white/8 overflow-hidden relative">
          <motion.div animate={{ x: ['-100%', '100%'] }} transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
            className="absolute inset-0 w-1/2" style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.06), transparent)' }} />
        </div>
        {/* Ingredients */}
        <div className="w-full h-3 rounded-full bg-white/5 overflow-hidden relative">
          <motion.div animate={{ x: ['-100%', '100%'] }} transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
            className="absolute inset-0 w-1/2" style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.05), transparent)' }} />
        </div>
        <div className="w-2/3 h-3 rounded-full bg-white/5 overflow-hidden relative">
          <motion.div animate={{ x: ['-100%', '100%'] }} transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut', delay: 0.35 }}
            className="absolute inset-0 w-1/2" style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.05), transparent)' }} />
        </div>
        {/* Button */}
        <div className="w-full h-10 rounded-xl bg-white/6 mt-2 overflow-hidden relative">
          <motion.div animate={{ x: ['-100%', '100%'] }} transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
            className="absolute inset-0 w-1/2" style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.06), transparent)' }} />
        </div>
      </div>
    </div>
  );
}

// ─── Skeleton grid (dynamic count) ─────────────────────────────────────────────────
export function MenuSkeletonGrid({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.05 }}
        >
          <SkeletonCard />
        </motion.div>
      ))}
    </div>
  );
}

// ─── Section loading spinner (inline, small) ───────────────────────────────────
export function InlineLoader({ label = 'Chargement…' }: { label?: string }) {
  return (
    <div className="flex flex-col items-center gap-3 py-12">
      <div className="relative w-12 h-12">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-0 rounded-full border border-transparent"
          style={{ borderTopColor: '#C1121F', borderWidth: 2 }}
        />
        <div className="absolute inset-2 flex items-center justify-center">
          <IslamicStar size={20} className="text-primary/70" />
        </div>
      </div>
      <p className="text-white/30 text-xs tracking-widest uppercase">{label}</p>
    </div>
  );
}
