import { useState, useRef, useMemo } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import CinematicFoodCard from './CinematicFoodCard';
import { Utensils } from 'lucide-react';

interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  priceMenu?: number;
  category: string;
  image: string;
  isPopular?: boolean;
  isNew?: boolean;
}

const categories = [
  { id: 'all', name: 'Tous', icon: '🍽️' },
  { id: 'burgers', name: 'Burgers', icon: '🍔' },
  { id: 'kebabs', name: 'Kebabs', icon: '🥙' },
  { id: 'sandwiches', name: 'Sandwiches', icon: '🥪' },
  { id: 'paninis', name: 'Paninis', icon: '🫓' },
  { id: 'frites', name: 'Frites', icon: '🍟' },
  { id: 'extras', name: 'Extras', icon: '🍗' },
  { id: 'desserts', name: 'Desserts', icon: '🍰' },
  { id: 'boissons', name: 'Boissons', icon: '🥤' },
];

const menuItems: MenuItem[] = [
  // Burgers
  { id: 1, name: 'Double Cheese', description: 'Double steak haché, double cheddar fondu, salade, tomate, oignons, sauce burger', price: 4.60, priceMenu: 7.60, category: 'burgers', image: '/uploads/double-cheese.jpg', isPopular: true },
  { id: 2, name: 'Fish Burger', description: 'Filet de poisson pané croustillant, salade, sauce tartare maison', price: 5.50, priceMenu: 8.50, category: 'burgers', image: '/uploads/fish-burger.jpg' },
  { id: 3, name: 'Chicken Burger', description: 'Beignet de poulet croustillant, cheddar fondu, salade, sauce mayo', price: 5.50, priceMenu: 8.50, category: 'burgers', image: '/uploads/chicken-burger.jpg', isPopular: true },
  { id: 4, name: 'Kefta Burger', description: 'Steak kefta épicé, oignons caramélisés, sauce harissa maison', price: 5.50, priceMenu: 8.50, category: 'burgers', image: '/uploads/kefta-burger.jpg' },
  { id: 5, name: 'Country Burger', description: 'Steak haché, galette de pomme de terre, cheddar, bacon', price: 5.50, priceMenu: 8.50, category: 'burgers', image: '/uploads/country-burger.jpg' },
  { id: 6, name: 'Ghom Ghom', description: 'Steak haché, oeuf, bacon, cheddar, sauce BBQ', price: 5.50, priceMenu: 8.50, category: 'burgers', image: '/uploads/country-burger.jpg' },
  { id: 7, name: 'Cordon Burger', description: 'Cordon bleu, fromage fondu, salade, sauce blanche', price: 5.50, priceMenu: 8.50, category: 'burgers', image: '/uploads/cordon-burger.jpg' },
  
  // Kebabs & Sandwiches
  { id: 8, name: 'Kebab Chèvre Miel', description: 'Viande grec, chèvre, miel, salade, tomate, oignons', price: 9.50, priceMenu: 11.00, category: 'kebabs', image: '/uploads/kebab-sandwich.jpg', isNew: true, isPopular: true },
  { id: 9, name: 'Escalope de Luxe', description: 'Escalope, oeuf, jambon dinde, champignons, cheddar', price: 10.50, priceMenu: 12.00, category: 'kebabs', image: '/uploads/kebab-sandwich.jpg' },
  { id: 10, name: 'Mixte', description: 'Kebab, steak, merguez, chicken - Le best of !', price: 9.50, priceMenu: 11.00, category: 'kebabs', image: '/uploads/kebab-sandwich.jpg' },
  { id: 11, name: 'Triple X', description: '3 steaks, fromage fondu, sauce spéciale', price: 9.50, priceMenu: 11.00, category: 'kebabs', image: '/uploads/kebab-sandwich.jpg' },
  { id: 12, name: 'Double', description: 'Steak ou kebab ou chicken au choix x2', price: 10.00, priceMenu: 11.00, category: 'kebabs', image: '/uploads/kebab-sandwich.jpg' },
  
  // Sandwiches
  { id: 13, name: 'Croque Monsieur', description: 'Jambon, fromage gratiné, béchamel maison', price: 4.50, priceMenu: 7.50, category: 'sandwiches', image: '/uploads/croque-monsieur.jpg', isPopular: true },
  { id: 14, name: 'Hummers H1', description: 'Le petit format généreux', price: 4.00, priceMenu: 7.00, category: 'sandwiches', image: '/uploads/croque-monsieur.jpg' },
  { id: 15, name: 'Hummers H2', description: 'Le format medium parfait', price: 5.50, priceMenu: 8.50, category: 'sandwiches', image: '/uploads/croque-monsieur.jpg' },
  { id: 16, name: 'Hummers H3', description: 'Le maxi pour les gros appétits', price: 6.50, priceMenu: 9.50, category: 'sandwiches', image: '/uploads/croque-monsieur.jpg' },
  
  // Paninis
  { id: 17, name: 'Panini Viande Hachée', description: 'Viande hachée, fromage fondu, sauce au choix', price: 5.00, priceMenu: 8.50, category: 'paninis', image: '/uploads/panini.jpg' },
  { id: 18, name: 'Panini Jambon Dinde', description: 'Jambon de dinde, emmental, tomate', price: 5.00, priceMenu: 8.50, category: 'paninis', image: '/uploads/panini.jpg' },
  { id: 19, name: 'Panini Poulet', description: 'Poulet grillé, fromage, sauce curry', price: 5.00, priceMenu: 8.50, category: 'paninis', image: '/uploads/panini.jpg' },
  { id: 20, name: 'Panini Merguez', description: 'Merguez grillée, oignons, harissa', price: 5.00, priceMenu: 8.50, category: 'paninis', image: '/uploads/panini.jpg' },
  { id: 21, name: 'Panini Thon', description: 'Thon, maïs, fromage, sauce cocktail', price: 5.00, priceMenu: 8.50, category: 'paninis', image: '/uploads/panini.jpg' },
  { id: 22, name: 'Panini 3 Fromages', description: 'Emmental, mozzarella, cheddar fondus', price: 5.00, priceMenu: 8.50, category: 'paninis', image: '/uploads/panini.jpg' },
  { id: 23, name: 'Panini Saumon', description: 'Saumon fumé, crème fraîche, aneth', price: 5.60, priceMenu: 8.50, category: 'paninis', image: '/uploads/panini.jpg' },
  
  // Frites
  { id: 24, name: 'Chessy Fries', description: 'Frites, fromage fondu, jalapeños, sauce au choix', price: 6.50, category: 'frites', image: '/uploads/chessy-fries.jpg', isNew: true, isPopular: true },
  { id: 25, name: 'Kebab Fries', description: 'Émincé de kebab, olive, oignon frit, cheesy sauce', price: 6.50, category: 'frites', image: '/uploads/chessy-fries.jpg' },
  { id: 26, name: 'Swiss Fries', description: 'Blanc de poulet, crème fraîche, champignon, cheesy', price: 6.50, category: 'frites', image: '/uploads/chessy-fries.jpg' },
  { id: 27, name: 'Mexican Fries', description: 'Viande hachée, poivron, oignon frit, cheesy', price: 6.50, category: 'frites', image: '/uploads/chessy-fries.jpg' },
  { id: 28, name: 'Curry Fries', description: 'Poulet mariné curry, jalapeños, oignon frit, cheesy', price: 6.50, category: 'frites', image: '/uploads/chessy-fries.jpg' },
  
  // Extras
  { id: 29, name: 'Tenders x5', description: 'Tenders de poulet croustillants', price: 5.00, category: 'extras', image: '/uploads/tenders.jpg' },
  { id: 30, name: 'Onion Rings x8', description: 'Rondelles d\'oignons panées croustillantes', price: 4.00, category: 'extras', image: '/uploads/onion-rings.jpg' },
  { id: 31, name: 'Mozzarella Sticks x5', description: 'Bâtonnets de mozzarella fondante', price: 4.00, category: 'extras', image: '/uploads/mozzarella-sticks.jpg' },
  { id: 32, name: 'Chicken Nuggets x5', description: 'Nuggets de poulet dorés', price: 4.00, category: 'extras', image: '/uploads/nuggets.jpg' },
  { id: 33, name: 'Wings', description: 'Ailes de poulet croustillantes', price: 7.00, category: 'extras', image: '/uploads/wings.jpg' },
  { id: 34, name: 'Nuggets', description: 'Portion généreuse de nuggets', price: 6.00, category: 'extras', image: '/uploads/nuggets.jpg' },
  
  // Barquettes
  { id: 35, name: 'Petite Frites', description: 'Portion individuelle', price: 2.00, category: 'frites', image: '/uploads/frites.jpg' },
  { id: 36, name: 'Moyenne Frites', description: 'Portion medium', price: 3.00, category: 'frites', image: '/uploads/frites.jpg' },
  { id: 37, name: 'Grande Frites', description: 'Grande portion', price: 4.00, category: 'frites', image: '/uploads/frites.jpg' },
  
  // Desserts
  { id: 38, name: 'Tiramisu', description: 'Recette traditionnelle italienne au mascarpone', price: 3.00, category: 'desserts', image: '/uploads/tiramisu.jpg', isPopular: true },
  { id: 39, name: 'Tarte au Daim', description: 'Tarte croustillante aux éclats de Daim', price: 3.00, category: 'desserts', image: '/uploads/tiramisu.jpg' },
  
  // Boissons
  { id: 40, name: 'Boisson 33cl', description: 'Coca, Fanta, Sprite, Oasis...', price: 2.00, category: 'boissons', image: '/uploads/cafe.jpg' },
  { id: 41, name: 'Boisson 50cl', description: 'Grand format', price: 2.50, category: 'boissons', image: '/uploads/cafe.jpg' },
  { id: 42, name: 'Eau 50cl', description: 'Eau minérale', price: 1.50, category: 'boissons', image: '/uploads/cafe.jpg' },
  { id: 43, name: 'Café', description: 'Expresso', price: 1.50, category: 'boissons', image: '/uploads/cafe.jpg' },
  { id: 44, name: 'Thé', description: 'Thé chaud', price: 1.50, category: 'boissons', image: '/uploads/cafe.jpg' },
];

export default function PremiumMenuSection() {
  const [activeCategory, setActiveCategory] = useState('all');
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  const filteredItems = useMemo(() => {
    if (activeCategory === 'all') {
      return menuItems;
    } else {
      return menuItems.filter(item => item.category === activeCategory);
    }
  }, [activeCategory]);

  return (
    <section id="menu" ref={sectionRef} className="py-24 px-4 relative">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
        <div className="absolute top-1/3 -right-32 w-64 h-64 bg-primary/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/3 -left-32 w-64 h-64 bg-primary/5 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : {}}
            transition={{ delay: 0.2, type: 'spring' }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full mb-6"
          >
            <Utensils size={16} className="text-primary" />
            <span className="text-white/70 text-sm font-medium uppercase tracking-wider">Notre Carte</span>
          </motion.div>
          
          <h2 className="font-display text-5xl sm:text-7xl mb-4">
            <span className="text-white">Le Menu </span>
            <span className="text-primary">Complet</span>
          </h2>
          <p className="text-white/50 max-w-xl mx-auto text-lg">
            Des saveurs authentiques préparées avec passion
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap justify-center gap-3 mb-16"
        >
          {categories.map((category, index) => (
            <motion.button
              key={category.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.1 * index }}
              onClick={() => setActiveCategory(category.id)}
              className={`relative px-5 py-3 rounded-xl font-medium text-sm transition-all duration-500 flex items-center gap-2 overflow-hidden ${
                activeCategory === category.id
                  ? 'category-pill-active text-white'
                  : 'bg-white/5 text-white/60 hover:bg-white/10 hover:text-white border border-white/10'
              }`}
            >
              <span className="text-lg">{category.icon}</span>
              <span className="relative z-10">{category.name}</span>
              {activeCategory === category.id && (
                <motion.div
                  layoutId="activeCategoryBg"
                  className="absolute inset-0 bg-gradient-to-r from-primary to-primary-dark -z-10"
                  transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                />
              )}
            </motion.button>
          ))}
        </motion.div>

        {/* Items Count */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center mb-8"
        >
          <span className="text-white/40 text-sm">
            {filteredItems.length} produit{filteredItems.length > 1 ? 's' : ''} trouvé{filteredItems.length > 1 ? 's' : ''}
          </span>
        </motion.div>

        {/* Menu Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <CinematicFoodCard
                key={item.id}
                item={item}
                index={index}
                isInView={isInView}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
