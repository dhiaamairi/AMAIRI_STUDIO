import { useState, useRef } from 'react';
import { motion, useInView, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Flame, Sparkles, ChevronDown, ChevronUp } from 'lucide-react';
import PremiumFoodCard from './PremiumFoodCard';
import CustomizeModal from './CustomizeModal';
import { getPopularItems, type MenuItem } from '../data/menuData';

const INITIAL_DISPLAY_COUNT = 6;

export default function PopularDishes() {
    const [dishes] = useState<MenuItem[]>(getPopularItems());
    const [showAll, setShowAll] = useState(false);
    const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
    const sectionRef = useRef<HTMLElement>(null);
    const isInView = useInView(sectionRef, { once: true, margin: '-50px' });

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ['start end', 'end start']
    });

    const parallaxY = useTransform(scrollYProgress, [0, 1], [100, -100]);
    const gridOpacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0, 1, 1, 0]);
    const reverseParallaxY = useTransform(scrollYProgress, [0, 1], [-50, 50]);

    return (
        <section ref={sectionRef} className="py-16 sm:py-24 lg:py-36 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
            {/* Premium Animated Background */}
            <div className="absolute inset-0 pointer-events-none">
                {/* Gradient Orbs - Smaller on mobile */}
                <motion.div
                    style={{ y: parallaxY }}
                    className="absolute top-0 left-1/4 w-48 sm:w-80 lg:w-[600px] h-48 sm:h-80 lg:h-[600px] bg-primary/[0.08] rounded-full blur-[80px] sm:blur-[120px] lg:blur-[150px]"
                />
                <motion.div
                    style={{ y: reverseParallaxY }}
                    className="absolute bottom-0 right-1/4 w-40 sm:w-64 lg:w-[500px] h-40 sm:h-64 lg:h-[500px] bg-primary/[0.05] rounded-full blur-[60px] sm:blur-[100px] lg:blur-[120px]"
                />

                {/* Floating Particles - Fewer on mobile */}
                {[...Array(6)].map((_, i) => (
                    <motion.div
                        key={i}
                        animate={{
                            y: [0, -30, 0],
                            opacity: [0.2, 0.5, 0.2],
                            scale: [1, 1.2, 1]
                        }}
                        transition={{
                            duration: 5 + i * 0.7,
                            repeat: Infinity,
                            delay: i * 0.4,
                        }}
                        className="absolute w-1 h-1 sm:w-1.5 sm:h-1.5 bg-primary/50 rounded-full hidden sm:block"
                        style={{
                            left: `${8 + i * 15}%`,
                            top: `${15 + (i % 5) * 18}%`,
                            boxShadow: '0 0 10px rgba(193, 18, 31, 0.5)'
                        }}
                    />
                ))}
            </div>

            {/* Animated Section Divider */}
            <div className="relative w-full max-w-5xl mx-auto mb-12 sm:mb-20 lg:mb-28">
                <div className="h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
                <motion.div
                    animate={{ x: ['-100%', '100%'] }}
                    transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                    className="absolute top-0 left-0 w-1/3 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent"
                />
            </div>

            <div className="max-w-7xl mx-auto relative z-10">
                {/* Premium Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                    className="text-center mb-10 sm:mb-16 lg:mb-20"
                >
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={isInView ? { scale: 1, opacity: 1 } : {}}
                        transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                        className="inline-flex items-center gap-2 sm:gap-4 px-4 sm:px-7 py-2 sm:py-3.5 bg-gradient-to-r from-primary/15 via-primary/10 to-primary/15 border border-primary/30 rounded-full mb-6 sm:mb-10"
                    >
                        <Flame size={16} className="text-primary animate-pulse" />
                        <span className="text-primary text-xs sm:text-sm font-semibold tracking-[0.15em] sm:tracking-[0.25em] uppercase">
                            Les Incontournables
                        </span>
                        <Sparkles size={16} className="text-primary animate-pulse" />
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.3, duration: 0.8 }}
                        className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl mb-4 sm:mb-8"
                    >
                        <span className="text-white">Nos Plats</span>
                        <br className="sm:hidden" />
                        <span className="text-primary drop-shadow-[0_0_20px_rgba(193,18,31,0.4)] sm:drop-shadow-[0_0_30px_rgba(193,18,31,0.4)]"> Populaires</span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.5, duration: 0.8 }}
                        className="text-white/45 max-w-2xl mx-auto text-sm sm:text-base lg:text-xl leading-relaxed px-4"
                    >
                        Découvrez nos créations les plus appréciées, préparées avec passion
                        et des ingrédients de première qualité
                    </motion.p>
                </motion.div>

                {/* Grid */}
                <motion.div
                    layout
                    style={{ opacity: gridOpacity }}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 xl:gap-10"
                >
                    <AnimatePresence>
                        {(showAll ? dishes : dishes.slice(0, INITIAL_DISPLAY_COUNT)).map((dish, index) => (
                            <PremiumFoodCard
                                key={dish.id}
                                item={dish}
                                index={index}
                                isInView={isInView}
                                variant="featured"
                                onCustomize={(item) => setSelectedItem(item)}
                            />
                        ))}
                    </AnimatePresence>
                </motion.div>

                {/* See More / See Less Button */}
                {dishes.length > INITIAL_DISPLAY_COUNT && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="text-center mt-8 sm:mt-12"
                    >
                        <motion.button
                            onClick={() => setShowAll(!showAll)}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="group relative inline-flex items-center gap-2 sm:gap-3 px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-primary/20 via-primary/10 to-primary/20 hover:from-primary/30 hover:via-primary/20 hover:to-primary/30 border border-primary/40 hover:border-primary/60 rounded-full text-white font-semibold transition-all duration-300 overflow-hidden text-sm sm:text-base"
                        >
                            {/* Animated background */}
                            <motion.div
                                className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/20 to-transparent"
                                animate={{ x: ['-100%', '100%'] }}
                                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                            />

                            {/* Icon */}
                            <motion.div
                                animate={{ y: showAll ? [0, -3, 0] : [0, 3, 0] }}
                                transition={{ duration: 1.5, repeat: Infinity }}
                                className="relative z-10"
                            >
                                {showAll ? (
                                    <ChevronUp size={20} className="text-primary" />
                                ) : (
                                    <ChevronDown size={20} className="text-primary" />
                                )}
                            </motion.div>

                            <span className="relative z-10">
                                {showAll ? 'Voir moins' : `Voir plus (${dishes.length - INITIAL_DISPLAY_COUNT})`}
                            </span>

                            {/* Glow effect */}
                            <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-[0_0_30px_rgba(193,18,31,0.4)]" />
                        </motion.button>
                    </motion.div>
                )}
            </div>

            <AnimatePresence>
                {selectedItem && (
                    <CustomizeModal
                        item={selectedItem}
                        onClose={() => setSelectedItem(null)}
                    />
                )}
            </AnimatePresence>
        </section>
    );
}
