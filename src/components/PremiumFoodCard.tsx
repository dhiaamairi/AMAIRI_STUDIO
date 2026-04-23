import { useState, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Settings2, Plus, Flame } from 'lucide-react';
import type { MenuItem } from '../data/menuData';
import { getDisplayPrice } from '../data/menuData';


interface PremiumFoodCardProps {
  item: MenuItem;
  index: number;
  isInView: boolean;
  variant?: 'default' | 'featured' | 'compact';
  onCustomize?: (item: MenuItem) => void;
}

export default function PremiumFoodCard({ item, index, isInView, variant = 'default', onCustomize }: PremiumFoodCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  // 3D Tilt Effect - Only on desktop
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 400, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 400, damping: 30 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['8deg', '-8deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-8deg', '8deg']);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || window.innerWidth < 1024) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  };



  const handleOpenCustomize = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsClicked(true);
    setTimeout(() => setIsClicked(false), 200);
    onCustomize?.(item);
  };

  const isFeatured = variant === 'featured' || item.is_popular;
  const price = getDisplayPrice(item);
  const description = item.ingredients || '';

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50, filter: 'blur(8px)', scale: 0.95 }}
      animate={isInView ? { opacity: 1, y: 0, filter: 'blur(0px)', scale: 1 } : {}}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{
        duration: 0.6,
        delay: Math.min(index * 0.08, 0.4),
        ease: [0.22, 1, 0.36, 1]
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX: isHovered ? rotateX : 0,
        rotateY: isHovered ? rotateY : 0,
        transformStyle: 'preserve-3d',
      }}
      className="relative group cursor-pointer"
    >
      {/* Glow Effect - Reduced on mobile */}
      <motion.div
        animate={{
          opacity: isHovered ? 1 : 0,
          scale: isHovered ? 1.02 : 1
        }}
        transition={{ duration: 0.3 }}
        className="absolute -inset-1 sm:-inset-2 rounded-2xl sm:rounded-3xl bg-gradient-to-r from-primary/40 via-red-500/30 to-primary/40 blur-lg sm:blur-2xl hidden sm:block"
      />

      {/* Main Card */}
      <motion.div
        animate={{
          scale: isClicked ? 0.97 : 1,
          y: isHovered ? -4 : 0
        }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className={`relative bg-gradient-to-b from-[#161616] via-[#111111] to-[#0a0a0a] rounded-xl sm:rounded-2xl overflow-hidden border transition-all duration-500 ${isHovered
            ? 'border-primary/60 shadow-[0_15px_40px_rgba(0,0,0,0.4),0_0_40px_rgba(193,18,31,0.2)]'
            : 'border-white/[0.06] shadow-[0_5px_20px_rgba(0,0,0,0.2)]'
          }`}
      >
        {/* Image Container */}
        <div className="relative h-40 sm:h-48 lg:h-56 overflow-hidden">
          {/* Skeleton */}
          {!imageLoaded && (
            <div className="absolute inset-0 bg-gradient-to-r from-[#1a1a1a] via-[#252525] to-[#1a1a1a] animate-pulse" />
          )}

          {/* Image */}
          <motion.div
            animate={{ scale: isHovered ? 1.08 : 1 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full h-full"
          >
            <img
              src={item.image_url}
              alt={item.name}
              onLoad={() => setImageLoaded(true)}
              className={`w-full h-full object-cover transition-all duration-500 ${imageLoaded ? 'opacity-100' : 'opacity-0'
                } ${isHovered ? 'brightness-110 saturate-[1.1]' : 'brightness-100 saturate-105'
                }`}
            />
          </motion.div>

          {/* Gradients */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/20 to-transparent" />
          <div className="absolute inset-0 shadow-[inset_0_0_60px_rgba(0,0,0,0.4)] sm:shadow-[inset_0_0_100px_rgba(0,0,0,0.5)]" />

          {/* Popular Badge */}
          {isFeatured && (
            <motion.div
              initial={{ x: -40, opacity: 0 }}
              animate={isInView ? { x: 0, opacity: 1 } : {}}
              transition={{ delay: Math.min(index * 0.08, 0.4) + 0.3, type: 'spring', stiffness: 300 }}
              className="absolute top-2 left-2 sm:top-3 sm:left-3 z-20"
            >
              <div className="flex items-center gap-1 px-2 py-1 sm:px-3 sm:py-1.5 bg-primary/90 backdrop-blur-md text-white text-[10px] sm:text-xs font-bold rounded-full border border-red-400/30 badge-glow">
                <Flame size={10} className="sm:w-3 sm:h-3" />
                <span className="hidden sm:inline">POPULAIRE</span>
                <span className="sm:hidden">TOP</span>
              </div>
            </motion.div>
          )}

          {/* Quick Customize Button */}
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{
              scale: isHovered ? 1 : 0,
              opacity: isHovered ? 1 : 0,
            }}
            transition={{ duration: 0.3, type: 'spring', stiffness: 400, damping: 20 }}
            onClick={handleOpenCustomize}
            className="absolute top-2 right-2 sm:top-3 sm:right-3 w-9 h-9 sm:w-11 sm:h-11 bg-primary rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(193,18,31,0.6)] z-20 border border-red-400/30"
          >
            <Plus size={20} className="text-white" />
          </motion.button>

          {/* Price Tag */}
          <motion.div
            initial={{ y: 20, opacity: 0, scale: 0.9 }}
            animate={isInView ? { y: 0, opacity: 1, scale: 1 } : {}}
            transition={{ delay: Math.min(index * 0.08, 0.4) + 0.4, type: 'spring', stiffness: 300 }}
            className="absolute bottom-2 right-2 sm:bottom-3 sm:right-3 z-20"
          >
            <div className="bg-black/80 backdrop-blur-lg px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg sm:rounded-xl border border-white/10">
              <span className="font-display text-xl sm:text-2xl lg:text-3xl text-primary">
                {price.toFixed(2)}
              </span>
              <span className="text-white/50 text-sm sm:text-base">€</span>
            </div>
          </motion.div>
        </div>

        {/* Content Section */}
        <div className="p-3 sm:p-4 lg:p-5">
          {/* Category */}
          <span className="text-primary/80 text-[10px] sm:text-xs font-semibold tracking-[0.15em] uppercase mb-1 sm:mb-2 block">
            {item.category}
          </span>

          {/* Name */}
          <h3 className="font-heading text-sm sm:text-base lg:text-lg font-semibold leading-tight mb-1 sm:mb-2 line-clamp-1 group-hover:text-primary transition-colors duration-300">
            {item.name}
          </h3>

          {/* Description */}
          <p className="text-white/45 text-xs sm:text-sm mb-3 sm:mb-4 line-clamp-2 leading-relaxed">
            {description}
          </p>

          {/* Price details (seul / menu) */}
          {item.price_seul && item.price_menu && (
            <div className="flex items-center gap-2 mb-3 text-xs text-white/40">
              <span>Seul: {item.price_seul.toFixed(2)}€</span>
              <span>•</span>
              <span>Menu: {item.price_menu.toFixed(2)}€</span>
            </div>
          )}

          {/* Customize & Add Button */}
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={handleOpenCustomize}
            className={`w-full py-2.5 sm:py-3 rounded-lg sm:rounded-xl font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all duration-300 ${
                isHovered
                  ? 'bg-primary text-white shadow-[0_0_25px_rgba(193,18,31,0.4)]'
                  : 'bg-white/[0.06] text-white/80 border border-white/[0.08]'
              }`}
          >
            <Settings2 size={14} />
            <span>Personnaliser & Commander</span>
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
}
