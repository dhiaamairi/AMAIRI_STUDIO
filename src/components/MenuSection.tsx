import { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence, useInView, useScroll, useTransform } from 'framer-motion';
import { Search, X, ChevronDown, ChevronUp } from 'lucide-react';
import PremiumFoodCard from './PremiumFoodCard';
import CustomizeModal from './CustomizeModal';
import { MenuSkeletonGrid } from './LoadingComponents';
import { getAllMenuItems, type MenuItem } from '../data/menuData';

const categories = [
  { id: 'Tous', label: 'Tous', icon: '🍽️' },
  { id: 'Burgers & Croques', label: 'Burgers', icon: '🍔' },
  { id: 'Pizzas', label: 'Pizzas', icon: '🍕' },
  { id: 'Tacos', label: 'Tacos', icon: '🌯' },
  { id: 'Tortillas', label: 'Tortillas', icon: '🫓' },
  { id: 'Sandwichs', label: 'Sandwichs', icon: '🥪' },
  { id: 'Paninis', label: 'Paninis', icon: '🥖' },
  { id: 'Couscous', label: 'Couscous', icon: '🍲' },
  { id: 'Assiettes', label: 'Assiettes', icon: '🍛' },
  { id: 'Salades', label: 'Salades', icon: '🥗' },
  { id: 'Barquettes', label: 'Barquettes', icon: '🍟' },
  { id: 'Menus Duo', label: 'Menus', icon: '📋' },
  { id: 'Desserts', label: 'Desserts', icon: '🍰' },
  { id: 'Boissons', label: 'Boissons', icon: '🥤' },
];

const INITIAL_DISPLAY_COUNT = 12;

export default function MenuSection() {
  const [items] = useState<MenuItem[]>(getAllMenuItems());
  const [activeCategory, setActiveCategory] = useState('Tous');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAll, setShowAll] = useState(false);
  const [loading, setLoading] = useState(true);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start']
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);

  // ── Round-robin interleave: picks one item at a time from each category
  //    so "Tous" shows a varied mix instead of all burgers then all pizzas
  function interleaveByCategory(source: MenuItem[]): MenuItem[] {
    const byCategory: Record<string, MenuItem[]> = {};
    source.forEach(item => {
      const cat = item.category ?? 'Autres';
      if (!byCategory[cat]) byCategory[cat] = [];
      byCategory[cat].push(item);
    });

    const buckets = Object.values(byCategory);
    const result: MenuItem[] = [];
    const maxLen = Math.max(...buckets.map(b => b.length));
    for (let i = 0; i < maxLen; i++) {
      buckets.forEach(bucket => {
        if (i < bucket.length) result.push(bucket[i]);
      });
    }
    return result;
  }

  const filteredItems = useMemo(() => {
    let filtered = items;

    if (activeCategory !== 'Tous') {
      filtered = filtered.filter(item => item.category === activeCategory);
    } else {
      // Interleave so the grid shows variety (1 burger, 1 pizza, 1 tacos…)
      filtered = interleaveByCategory(filtered);
    }

    if (searchQuery) {
      filtered = filtered.filter(item =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (item.ingredients && item.ingredients.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }

    return filtered;
  }, [activeCategory, searchQuery, items]);

  useEffect(() => {
    setShowAll(false);
    
    // Simulate loading on category change
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(t);
  }, [activeCategory, searchQuery]);

  const displayedItems = showAll ? filteredItems : filteredItems.slice(0, INITIAL_DISPLAY_COUNT);
  const hasMoreItems = filteredItems.length > INITIAL_DISPLAY_COUNT;

  return (
    <section
      id="menu"
      ref={sectionRef}
      className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
    >
      {/* Animated Background */}
      <motion.div
        style={{ y: backgroundY }}
        className="absolute inset-0 pointer-events-none"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
        <div className="absolute top-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
        <div className="absolute bottom-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
      </motion.div>

      {/* Section Divider */}
      <div className="red-line-divider w-full max-w-4xl mx-auto mb-12 sm:mb-16 lg:mb-24" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-8 sm:mb-12 lg:mb-16"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="inline-block text-primary text-xs sm:text-sm font-medium tracking-widest uppercase mb-4 sm:mb-6 px-3 sm:px-4 py-1.5 sm:py-2 border border-primary/30 rounded-full"
          >
            Notre Carte
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl mb-4 sm:mb-6"
          >
            Le Menu <span className="text-primary">Complet</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.4 }}
            className="text-white/50 max-w-xl mx-auto text-sm sm:text-base lg:text-lg px-4"
          >
            Des saveurs authentiques préparées avec passion et des ingrédients de qualité
          </motion.p>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          className="max-w-md mx-auto mb-6 sm:mb-8"
        >
          <div className="relative">
            <Search className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 text-white/30" size={18} />
            <input
              type="text"
              placeholder="Rechercher un plat..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-full pl-10 sm:pl-12 pr-10 sm:pr-12 py-3 sm:py-4 text-white placeholder-white/30 transition-all duration-300 focus:border-primary/50 focus:bg-white/10 text-sm sm:text-base"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white transition-colors p-1"
              >
                <X size={18} />
              </button>
            )}
          </div>
        </motion.div>

        {/* Category Filter - Scrollable */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-8 sm:mb-12 -mx-4 px-4"
        >
          <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory">
            {categories.map((category, index) => (
              <motion.button
                key={category.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.5 + index * 0.03 }}
                onClick={() => setActiveCategory(category.id)}
                className={`relative px-3 sm:px-4 lg:px-6 py-2.5 sm:py-3 rounded-full font-medium text-xs sm:text-sm transition-all duration-400 overflow-hidden whitespace-nowrap snap-start flex-shrink-0 ${activeCategory === category.id
                  ? 'text-white'
                  : 'text-white/60 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10'
                  }`}
              >
                {/* Active Background */}
                {activeCategory === category.id && (
                  <motion.div
                    layoutId="activeCategoryBg"
                    className="absolute inset-0 bg-primary shadow-[0_0_20px_rgba(193,18,31,0.5)] sm:shadow-[0_0_30px_rgba(193,18,31,0.5)]"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                  />
                )}

                {/* Content */}
                <span className="relative z-10 flex items-center gap-1.5 sm:gap-2">
                  <span className="text-sm sm:text-base">{category.icon}</span>
                  <span className="hidden xs:inline sm:inline">{category.label}</span>
                </span>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Results Count */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center mb-6 sm:mb-8"
        >
          <span className="text-white/40 text-xs sm:text-sm">
            {showAll ? filteredItems.length : Math.min(filteredItems.length, INITIAL_DISPLAY_COUNT)} sur {filteredItems.length} plat{filteredItems.length > 1 ? 's' : ''}
          </span>
        </motion.div>

        {/* Menu Grid */}
        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div
              key="skeleton"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <MenuSkeletonGrid count={8} />
            </motion.div>
          ) : (
            <motion.div
              key="grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6"
            >
              <AnimatePresence mode="popLayout">
                {displayedItems.map((item, index) => (
                  <PremiumFoodCard
                    key={item.id}
                    item={item}
                    index={index}
                    isInView={isInView}
                    variant="default"
                    onCustomize={setSelectedItem}
                  />
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>

        {/* See More / See Less Button */}
        {hasMoreItems && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-center mt-8 sm:mt-12"
          >
            <motion.button
              onClick={() => setShowAll(!showAll)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group relative inline-flex items-center gap-2 sm:gap-3 px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-primary/20 via-primary/10 to-primary/20 hover:from-primary/30 hover:via-primary/20 hover:to-primary/30 border border-primary/40 hover:border-primary/60 rounded-full text-white font-semibold transition-all duration-300 overflow-hidden text-sm sm:text-base"
            >
              {/* Animated background shimmer */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/20 to-transparent"
                animate={{ x: ['-100%', '100%'] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
              />

              {/* Animated Icon */}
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
                {showAll ? 'Voir moins' : `Voir plus (${filteredItems.length - INITIAL_DISPLAY_COUNT})`}
              </span>

              {/* Hover glow */}
              <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-[0_0_30px_rgba(193,18,31,0.4)]" />
            </motion.button>
          </motion.div>
        )}

        {/* Empty State */}
        {filteredItems.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-12 sm:py-20"
          >
            <div className="text-5xl sm:text-6xl mb-4">🔍</div>
            <h3 className="font-heading text-xl sm:text-2xl mb-2">Aucun résultat</h3>
            <p className="text-white/50 mb-6 text-sm sm:text-base">Essayez une autre recherche ou catégorie</p>
            <button
              onClick={() => { setSearchQuery(''); setActiveCategory('Tous'); }}
              className="px-5 sm:px-6 py-2.5 sm:py-3 bg-primary/20 hover:bg-primary/30 border border-primary/50 rounded-full text-primary font-medium transition-colors text-sm sm:text-base"
            >
              Réinitialiser les filtres
            </button>
          </motion.div>
        )}
      </div>

      {/* Customize Modal */}
      <CustomizeModal item={selectedItem} onClose={() => setSelectedItem(null)} />
    </section>
  );
}
