import { useState, useRef, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ShoppingCart, Plus, Flame, Star } from 'lucide-react';

interface FoodItem {
  id: number;
  name: string;
  description: string;
  price: number;
  priceMenu?: number;
  category: string;
  image: string;
  isPopular?: boolean;
  isNew?: boolean;
  rating?: number;
}

interface CinematicFoodCardProps {
  item: FoodItem;
  index: number;
  isInView: boolean;
  variant?: 'default' | 'featured' | 'compact';
}

export default function CinematicFoodCard({ item, index, isInView, variant = 'default' }: CinematicFoodCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [showPrice, setShowPrice] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  // 3D Tilt effect
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['8deg', '-8deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-8deg', '8deg']);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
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

  useEffect(() => {
    if (isInView) {
      const timer = setTimeout(() => setShowPrice(true), 500 + index * 100);
      return () => clearTimeout(timer);
    }
  }, [isInView, index]);

  const handleClick = () => {
    setIsClicked(true);
    setTimeout(() => setIsClicked(false), 300);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 80, scale: 0.9 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ 
        duration: 0.8, 
        delay: index * 0.1,
        ease: [0.25, 0.46, 0.45, 0.94]
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      style={{
        rotateX: isHovered ? rotateX : 0,
        rotateY: isHovered ? rotateY : 0,
        transformStyle: 'preserve-3d',
        perspective: 1000,
      }}
      className={`group relative cursor-pointer ${
        variant === 'featured' ? 'col-span-2 row-span-2' : ''
      }`}
    >
      {/* Main Card */}
      <motion.div
        animate={{
          scale: isClicked ? 0.95 : 1,
          boxShadow: isHovered 
            ? '0 25px 50px -12px rgba(0, 0, 0, 0.8), 0 0 60px rgba(193, 18, 31, 0.3)'
            : '0 10px 40px -15px rgba(0, 0, 0, 0.5)'
        }}
        transition={{ duration: 0.3 }}
        className={`relative bg-gradient-to-b from-[#151515] to-[#0a0a0a] rounded-2xl overflow-hidden border border-white/5 ${
          isHovered ? 'border-primary/30' : ''
        }`}
      >
        {/* Animated Border Glow */}
        <div className={`absolute inset-0 rounded-2xl transition-opacity duration-500 ${
          isHovered ? 'opacity-100' : 'opacity-0'
        }`}>
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary/20 via-transparent to-primary/20" />
        </div>

        {/* Image Container */}
        <div className={`relative overflow-hidden ${
          variant === 'featured' ? 'h-80' : variant === 'compact' ? 'h-40' : 'h-56'
        }`}>
          {/* Background Glow */}
          <div className={`absolute inset-0 bg-gradient-radial from-primary/20 via-transparent to-transparent opacity-0 transition-opacity duration-700 ${
            isHovered ? 'opacity-100' : ''
          }`} />

          {/* Image */}
          <motion.img
            src={item.image}
            alt={item.name}
            animate={{
              scale: isHovered ? 1.15 : 1,
              filter: isHovered ? 'brightness(1.1) contrast(1.05)' : 'brightness(1) contrast(1)'
            }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="w-full h-full object-cover"
          />

          {/* Cinematic Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-transparent" />

          {/* Light Streak Effect */}
          <div className={`absolute inset-0 overflow-hidden pointer-events-none ${
            isHovered ? 'opacity-100' : 'opacity-0'
          } transition-opacity duration-300`}>
            <div className="light-streak" style={{ animationDelay: '0s' }} />
          </div>

          {/* Badges */}
          <div className="absolute top-4 left-4 flex flex-col gap-2 z-10">
            {item.isPopular && (
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={isInView ? { x: 0, opacity: 1 } : {}}
                transition={{ delay: 0.3 + index * 0.1 }}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-primary/90 backdrop-blur-sm rounded-full text-xs font-bold uppercase tracking-wider shadow-lg shadow-primary/30"
              >
                <Flame size={12} className="animate-pulse" />
                Populaire
              </motion.div>
            )}
            {item.isNew && (
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={isInView ? { x: 0, opacity: 1 } : {}}
                transition={{ delay: 0.4 + index * 0.1 }}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-yellow-500 to-orange-500 backdrop-blur-sm rounded-full text-xs font-bold uppercase tracking-wider text-black"
              >
                NEW !!!
              </motion.div>
            )}
          </div>

          {/* Rating */}
          {item.rating && (
            <motion.div
              initial={{ scale: 0 }}
              animate={isInView ? { scale: 1 } : {}}
              transition={{ delay: 0.5 + index * 0.1, type: 'spring' }}
              className="absolute top-4 right-4 flex items-center gap-1 px-2 py-1 bg-black/60 backdrop-blur-sm rounded-lg"
            >
              <Star size={14} className="fill-yellow-400 text-yellow-400" />
              <span className="text-sm font-semibold">{item.rating}</span>
            </motion.div>
          )}

          {/* Quick Add Button */}
          <motion.button
            initial={{ scale: 0, rotate: -180 }}
            animate={{ 
              scale: isHovered ? 1 : 0, 
              rotate: isHovered ? 0 : -180,
              y: isHovered ? 0 : 20
            }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="absolute top-4 right-4 w-12 h-12 bg-primary rounded-full flex items-center justify-center shadow-lg shadow-primary/50 hover:bg-primary-dark transition-colors z-20"
            onClick={(e) => {
              e.stopPropagation();
              // Add to cart logic
            }}
          >
            <Plus size={24} strokeWidth={3} />
          </motion.button>
        </div>

        {/* Content */}
        <div className="relative p-5" style={{ transform: 'translateZ(50px)' }}>
          {/* Category Tag */}
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 + index * 0.1 }}
            className="text-primary/80 text-xs font-semibold uppercase tracking-widest mb-2 block"
          >
            {item.category}
          </motion.span>

          {/* Name with animated underline */}
          <h3 className="font-accent text-xl font-semibold mb-2 text-white group-hover:text-white transition-colors">
            <span className="dish-name-underline">{item.name}</span>
          </h3>

          {/* Description */}
          <p className="text-white/50 text-sm mb-4 line-clamp-2 leading-relaxed">
            {item.description}
          </p>

          {/* Price Section */}
          <div className="flex items-end justify-between">
            <div className="flex items-baseline gap-3">
              {/* Solo Price */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={showPrice ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5 }}
                className="flex flex-col"
              >
                <span className="text-white/40 text-[10px] uppercase tracking-wider">Seul</span>
                <span className="font-display text-2xl text-white">
                  {item.price.toFixed(2)}€
                </span>
              </motion.div>

              {/* Menu Price */}
              {item.priceMenu && (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={showPrice ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="flex flex-col"
                >
                  <span className="text-primary/60 text-[10px] uppercase tracking-wider">Menu</span>
                  <span className="font-display text-2xl text-primary fire-glow rounded px-1">
                    {item.priceMenu.toFixed(2)}€
                  </span>
                </motion.div>
              )}
            </div>

            {/* Add to Cart Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium text-sm transition-all duration-300 ${
                isHovered 
                  ? 'bg-primary text-white shadow-lg shadow-primary/40 pulse-glow' 
                  : 'bg-white/5 text-white/70 hover:bg-white/10 border border-white/10'
              }`}
            >
              <ShoppingCart size={16} />
              <span className="hidden sm:inline">Ajouter</span>
            </motion.button>
          </div>
        </div>

        {/* Bottom Glow Line */}
        <div className={`absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent transition-opacity duration-500 ${
          isHovered ? 'opacity-100' : 'opacity-0'
        }`} />
      </motion.div>
    </motion.div>
  );
}
