import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, ShoppingCart, Flame, Sparkles, Check } from 'lucide-react';
import { getPopularItems, getDisplayPrice, type MenuItem } from '../data/menuData';
import { useOrder } from '../context/OrderContext';

export default function FeaturedShowcase() {
  const [featured] = useState<MenuItem[]>(getPopularItems().slice(0, 6));
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isAdded, setIsAdded] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const { dispatch } = useOrder();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start']
  });

  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.85, 1.05, 0.85]);
  const textY = useTransform(scrollYProgress, [0, 0.5, 1], [80, 0, -80]);
  const bgOpacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  useEffect(() => {
    if (featured.length === 0) return;
    const interval = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prev) => (prev + 1) % featured.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [featured.length]);

  const nextSlide = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % featured.length);
  };

  const prevSlide = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + featured.length) % featured.length);
  };

  const handleAddToCart = () => {
    if (!currentItem) return;
    dispatch({
      type: 'ADD_TO_CART_DIRECT',
      payload: {
        id: String(currentItem.id),
        category: currentItem.category?.toLowerCase().split(' ')[0] || 'autres',
        subcategory: currentItem.category || '',
        name: currentItem.name,
        ingredients: currentItem.ingredients || '',
        price: currentItem.price_seul ?? currentItem.price_menu ?? 0,
        menuPrice: currentItem.price_menu ?? null,
        isPopular: currentItem.is_popular,
        emoji: undefined,
      }
    });
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  if (featured.length === 0) return null;

  const currentItem = featured[currentIndex];
  const price = getDisplayPrice(currentItem);

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 500 : -500,
      opacity: 0,
      scale: 0.8,
      rotateY: direction > 0 ? 25 : -25,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      rotateY: 0,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 500 : -500,
      opacity: 0,
      scale: 0.8,
      rotateY: direction < 0 ? 25 : -25,
    }),
  };

  return (
    <section ref={sectionRef} className="py-32 px-4 relative overflow-hidden">
      {/* Animated Background */}
      <motion.div style={{ opacity: bgOpacity }} className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-primary/[0.03] to-black" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(193,18,31,0.1),transparent_70%)]" />
      </motion.div>

      {/* Floating Particles */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          animate={{
            y: [0, -40, 0],
            x: [0, Math.sin(i) * 20, 0],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: 5 + i * 0.5,
            repeat: Infinity,
            delay: i * 0.3,
          }}
          className="absolute w-1 h-1 bg-primary/60 rounded-full"
          style={{
            left: `${10 + i * 12}%`,
            top: `${20 + (i % 4) * 20}%`,
          }}
        />
      ))}

      {/* Large Ambient Orbs */}
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.15, 0.25, 0.15]
        }}
        transition={{ duration: 10, repeat: Infinity }}
        className="absolute top-1/4 -left-48 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px]"
      />
      <motion.div
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.1, 0.2, 0.1]
        }}
        transition={{ duration: 12, repeat: Infinity }}
        className="absolute bottom-1/4 -right-48 w-[400px] h-[400px] bg-primary/15 rounded-full blur-[100px]"
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-3 px-5 py-2.5 bg-primary/10 border border-primary/30 rounded-full mb-6"
          >
            <Sparkles size={16} className="text-primary" />
            <span className="text-primary text-sm font-medium tracking-widest uppercase">Sélection du Chef</span>
            <Sparkles size={16} className="text-primary" />
          </motion.div>

          <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl">
            <span className="text-white">Nos </span>
            <span className="text-primary">Signatures</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center min-h-[650px]">
          {/* Image Side with 3D Effect */}
          <motion.div
            style={{ scale: imageScale }}
            className="relative perspective-1000"
          >
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  duration: 0.6,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative"
                style={{ transformStyle: 'preserve-3d' }}
              >
                {/* Multi-layer Glow */}
                <div className="absolute inset-0 bg-primary/40 blur-[80px] rounded-full transform scale-75 -z-10" />
                <div className="absolute inset-0 bg-primary/20 blur-[40px] rounded-full transform scale-90 -z-10" />

                {/* Main Image Container */}
                <div className="relative rounded-3xl overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.5),0_0_60px_rgba(193,18,31,0.2)]">
                  <motion.img
                    src={currentItem.image_url}
                    alt={currentItem.name}
                    className="w-full h-[450px] sm:h-[550px] object-cover"
                    style={{
                      filter: 'contrast(1.08) saturate(1.15) brightness(1.02)'
                    }}
                  />

                  {/* Cinematic Overlays */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30" />
                  <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/30" />
                  <div className="absolute inset-0 shadow-[inset_0_0_150px_rgba(0,0,0,0.5)]" />

                  {/* Animated Red Accent */}
                  <motion.div
                    animate={{ opacity: [0.3, 0.6, 0.3] }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="absolute inset-0 bg-gradient-to-t from-primary/30 via-transparent to-transparent mix-blend-overlay"
                  />

                  {/* Signature Badge */}
                  <motion.div
                    initial={{ x: -50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.3, type: 'spring' }}
                    className="absolute top-6 left-6"
                  >
                    <div className="flex items-center gap-2 px-4 py-2 bg-primary/95 backdrop-blur-md rounded-full shadow-[0_0_30px_rgba(193,18,31,0.6)] border border-red-400/30">
                      <Flame size={18} className="animate-pulse" />
                      <span className="font-bold text-sm tracking-wide">SIGNATURE</span>
                    </div>
                  </motion.div>

                  {/* Price Tag */}
                  <motion.div
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.4, type: 'spring' }}
                    className="absolute bottom-6 right-6"
                  >
                    <div className="bg-black/80 backdrop-blur-xl px-6 py-3 rounded-2xl border border-white/10 shadow-[0_0_40px_rgba(193,18,31,0.3)]">
                      <span className="font-display text-5xl text-primary drop-shadow-[0_0_15px_rgba(193,18,31,0.6)]">
                        {price.toFixed(2)}
                      </span>
                      <span className="text-white/50 text-2xl ml-1">€</span>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* Content Side */}
          <motion.div style={{ y: textY }} className="lg:pl-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -60 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <motion.span
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="text-primary text-sm font-semibold tracking-[0.2em] uppercase mb-4 block"
                >
                  {currentItem.category}
                </motion.span>

                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="font-display text-5xl sm:text-6xl lg:text-7xl mb-6 leading-[0.9]"
                >
                  {currentItem.name}
                </motion.h2>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-white/55 text-lg sm:text-xl mb-8 leading-relaxed max-w-lg"
                >
                  {currentItem.ingredients || 'Une création signature de notre chef'}
                </motion.p>

                {/* Rating */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="flex items-center gap-4 mb-10"
                >
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ delay: 0.5 + i * 0.1, type: 'spring' }}
                      >
                        <Star
                          size={22}
                          className={i < 5 ? 'fill-primary text-primary drop-shadow-[0_0_8px_rgba(193,18,31,0.6)]' : 'text-white/20'}
                        />
                      </motion.div>
                    ))}
                  </div>
                  <span className="text-white/40 text-sm">(127 avis)</span>
                </motion.div>

                {/* CTA Button */}
                <motion.button
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={handleAddToCart}
                  className={`glow-btn flex items-center gap-3 text-lg px-10 py-5 transition-colors ${
                    isAdded ? 'bg-green-600 border-green-500' : ''
                  }`}
                >
                  {isAdded ? <Check size={22} /> : <ShoppingCart size={22} />}
                  {isAdded ? 'Ajouté !' : 'Ajouter au panier'}
                </motion.button>
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="flex items-center gap-6 mt-14"
            >
              <motion.button
                onClick={prevSlide}
                whileHover={{ scale: 1.1, backgroundColor: 'rgba(193, 18, 31, 0.2)' }}
                whileTap={{ scale: 0.95 }}
                className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center transition-colors group"
              >
                <ChevronLeft size={26} className="text-white/70 group-hover:text-primary transition-colors" />
              </motion.button>

              {/* Dots */}
              <div className="flex gap-3">
                {featured.map((_, i) => (
                  <motion.button
                    key={i}
                    onClick={() => {
                      setDirection(i > currentIndex ? 1 : -1);
                      setCurrentIndex(i);
                    }}
                    whileHover={{ scale: 1.2 }}
                    animate={{
                      width: i === currentIndex ? 40 : 10,
                      backgroundColor: i === currentIndex ? '#C1121F' : 'rgba(255,255,255,0.2)',
                      boxShadow: i === currentIndex ? '0 0 20px rgba(193, 18, 31, 0.8)' : 'none'
                    }}
                    transition={{ duration: 0.4 }}
                    className="h-2.5 rounded-full"
                  />
                ))}
              </div>

              <motion.button
                onClick={nextSlide}
                whileHover={{ scale: 1.1, backgroundColor: 'rgba(193, 18, 31, 0.2)' }}
                whileTap={{ scale: 0.95 }}
                className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center transition-colors group"
              >
                <ChevronRight size={26} className="text-white/70 group-hover:text-primary transition-colors" />
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
