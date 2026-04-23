import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Smartphone, Clock, MapPin, Truck, Store, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

const orderPlatforms = [
  {
    name: 'Uber Eats',
    description: 'Livraison rapide à domicile',
    url: 'https://www.ubereats.com/fr/store/lescale-de-bercy/CmV7zyzXQi-GK-oOwQRUxQ?utm_campaign=CM2508147-search-free-nonbrand-google-pas_e_all_acq_Global&utm_medium=search-free-nonbrand&utm_source=google-pas',
    color: '#06C167',
    gradientFrom: '#06C167',
    gradientTo: '#00A86B',
    image: '/uploads/ubereats-logo.jpg',
    icon: Truck
  },
  {
    name: 'Commande Directe',
    description: 'Commander directement auprès du restaurant',
    url: '/commander',
    color: '#C1121F',
    gradientFrom: '#C1121F',
    gradientTo: '#8B0000',
    image: '/uploads/logo-escale-bercy.png',
    icon: Store
  }
];

export default function OrderSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section id="commander" ref={sectionRef} className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Animated Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-transparent to-primary/10" />
      
      {/* Floating Orbs - Smaller on mobile */}
      <motion.div
        animate={{ 
          scale: [1, 1.3, 1], 
          opacity: [0.1, 0.25, 0.1],
          x: [0, 30, 0],
          y: [0, -20, 0]
        }}
        transition={{ duration: 10, repeat: Infinity }}
        className="absolute top-1/4 left-1/4 w-48 sm:w-80 lg:w-[500px] h-48 sm:h-80 lg:h-[500px] bg-primary/30 rounded-full blur-[80px] sm:blur-[120px] lg:blur-[150px]"
      />
      <motion.div
        animate={{ 
          scale: [1.2, 1, 1.2], 
          opacity: [0.15, 0.3, 0.15],
          x: [0, -30, 0],
          y: [0, 30, 0]
        }}
        transition={{ duration: 12, repeat: Infinity }}
        className="absolute bottom-1/4 right-1/4 w-40 sm:w-64 lg:w-[400px] h-40 sm:h-64 lg:h-[400px] bg-primary/20 rounded-full blur-[60px] sm:blur-[100px] lg:blur-[120px]"
      />

      {/* Animated Particles - Fewer on mobile */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          animate={{
            y: [0, -40, 0],
            x: [0, Math.sin(i) * 20, 0],
            opacity: [0.2, 0.5, 0.2],
            scale: [1, 1.3, 1]
          }}
          transition={{
            duration: 4 + i * 0.5,
            repeat: Infinity,
            delay: i * 0.3,
          }}
          className="absolute w-1.5 h-1.5 sm:w-2 sm:h-2 bg-primary/60 rounded-full hidden sm:block"
          style={{
            left: `${5 + i * 12}%`,
            top: `${20 + (i % 4) * 20}%`,
            boxShadow: '0 0 15px rgba(193, 18, 31, 0.8)'
          }}
        />
      ))}
      
      {/* Section Divider */}
      <div className="relative w-full max-w-5xl mx-auto mb-12 sm:mb-16 lg:mb-24">
        <div className="h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
        <motion.div
          animate={{ x: ['-100%', '100%'] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
          className="absolute top-0 left-0 w-1/3 h-px bg-gradient-to-r from-transparent via-white/80 to-transparent"
        />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-10 sm:mb-16 lg:mb-20"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={isInView ? { scale: 1, opacity: 1 } : {}}
            transition={{ delay: 0.2, type: 'spring' }}
            className="inline-flex items-center gap-2 sm:gap-3 px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-primary/20 via-primary/10 to-primary/20 border border-primary/40 rounded-full mb-6 sm:mb-8"
          >
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
            >
              <Smartphone size={18} className="text-primary" />
            </motion.div>
            <span className="text-primary text-xs sm:text-sm font-semibold tracking-[0.15em] sm:tracking-[0.2em] uppercase">
              Commandez en Ligne
            </span>
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-primary rounded-full"
            />
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl mb-4 sm:mb-6"
          >
            <span className="text-white">Commandez </span>
            <span className="text-primary drop-shadow-[0_0_20px_rgba(193,18,31,0.5)] sm:drop-shadow-[0_0_30px_rgba(193,18,31,0.5)]">Maintenant</span>
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.4 }}
            className="text-white/50 max-w-xl mx-auto text-sm sm:text-base lg:text-lg px-4"
          >
            Livraison à domicile ou Click & Collect - Choisissez votre plateforme préférée
          </motion.p>
        </motion.div>

        {/* Order Platforms - Centered Grid */}
        <div className="flex flex-wrap justify-center gap-4 sm:gap-6 lg:gap-8 mb-12 sm:mb-16 lg:mb-20">
          {orderPlatforms.map((platform, index) => (
            <motion.div
              key={platform.name}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ delay: index * 0.15 + 0.3, type: 'spring', stiffness: 100 }}
              whileHover={{ scale: 1.05, y: -10 }}
              whileTap={{ scale: 0.98 }}
              className="group relative w-full sm:w-[280px] lg:w-[300px] overflow-hidden"
            >
              <Link
                to={platform.url}
                target={platform.url.startsWith('http') ? "_blank" : "_self"}
                rel={platform.url.startsWith('http') ? "noopener noreferrer" : ""}
                className="block"
              >
              {/* Card Container */}
              <div className="relative bg-gradient-to-b from-[#1a1a1a] to-[#0a0a0a] rounded-2xl sm:rounded-3xl overflow-hidden border-2 border-white/10 hover:border-primary/60 transition-all duration-500">
                
                {/* Image Section */}
                <div className="relative h-36 sm:h-44 lg:h-48 overflow-hidden">
                   <motion.img
                    src={platform.image}
                    alt={platform.name}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    loading="lazy"
                  />
                  {/* Gradient Overlay */}
                  <div 
                    className="absolute inset-0 opacity-60 group-hover:opacity-80 transition-opacity duration-500"
                    style={{ 
                      background: `linear-gradient(135deg, ${platform.gradientFrom}40, ${platform.gradientTo}80)` 
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
                  
                  {/* Floating Icon */}
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : {}}
                    transition={{ delay: index * 0.15 + 0.5, type: 'spring' }}
                    whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
                    className="absolute top-3 right-3 sm:top-4 sm:right-4 w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-xl sm:rounded-2xl flex items-center justify-center shadow-2xl"
                    style={{ 
                      background: `linear-gradient(135deg, ${platform.gradientFrom}, ${platform.gradientTo})`,
                      boxShadow: `0 10px 40px ${platform.color}60`
                    }}
                  >
                    <platform.icon size={24} className="text-white" />
                  </motion.div>

                  {/* Animated Shine Effect */}
                  <motion.div
                    initial={{ x: '-100%', opacity: 0 }}
                    whileHover={{ x: '200%', opacity: [0, 1, 0] }}
                    transition={{ duration: 0.8 }}
                    className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/30 to-transparent transform -skew-x-12"
                  />
                </div>

                {/* Content Section */}
                <div className="p-4 sm:p-5 lg:p-6 text-center">
                  <motion.h3 
                    className="font-display text-2xl sm:text-2xl lg:text-3xl mb-1 sm:mb-2 transition-colors duration-300"
                    style={{ color: platform.color }}
                  >
                    {platform.name}
                  </motion.h3>
                  <p className="text-white/60 text-xs sm:text-sm mb-4 sm:mb-5">{platform.description}</p>
                  
                  {/* CTA Button */}
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="inline-flex items-center gap-2 sm:gap-3 px-5 sm:px-6 lg:px-8 py-2.5 sm:py-3 rounded-full font-semibold text-white transition-all duration-300 text-sm sm:text-base"
                    style={{ 
                      background: `linear-gradient(135deg, ${platform.gradientFrom}, ${platform.gradientTo})`,
                      boxShadow: `0 5px 30px ${platform.color}50`
                    }}
                  >
                    <span>Commander</span>
                    <motion.div
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      <ExternalLink size={16} />
                    </motion.div>
                  </motion.div>
                </div>

                {/* Bottom Glow Line */}
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.4 }}
                  className="absolute bottom-0 left-0 right-0 h-1 origin-center"
                  style={{ background: `linear-gradient(90deg, transparent, ${platform.color}, transparent)` }}
                />

                {/* Outer Glow on Hover */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  className="absolute -inset-1 rounded-2xl sm:rounded-3xl -z-10 blur-xl transition-opacity duration-500"
                  style={{ background: `${platform.color}30` }}
                />
              </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Info Cards - Centered */}
        <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.7 }}
            whileHover={{ scale: 1.05, y: -5 }}
            className="bg-gradient-to-b from-[#161616] to-[#0a0a0a] border border-white/10 hover:border-primary/50 rounded-xl sm:rounded-2xl p-5 sm:p-6 lg:p-8 text-center w-full sm:w-[200px] lg:w-[280px] transition-all duration-300"
          >
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <Clock className="text-primary mx-auto mb-3 sm:mb-4" size={32} />
            </motion.div>
            <h4 className="font-heading font-semibold text-base sm:text-lg lg:text-xl mb-1 sm:mb-2">Horaires</h4>
            <p className="text-white/60 text-xs sm:text-sm">Tous les jours</p>
            <p className="text-primary font-bold text-lg sm:text-xl mt-1">10h00 - 02h00</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.8 }}
            whileHover={{ scale: 1.05, y: -5 }}
            className="bg-gradient-to-b from-[#161616] to-[#0a0a0a] border border-white/10 hover:border-primary/50 rounded-xl sm:rounded-2xl p-5 sm:p-6 lg:p-8 text-center w-full sm:w-[200px] lg:w-[280px] transition-all duration-300"
          >
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <MapPin className="text-primary mx-auto mb-3 sm:mb-4" size={32} />
            </motion.div>
            <h4 className="font-heading font-semibold text-base sm:text-lg lg:text-xl mb-1 sm:mb-2">Adresse</h4>
            <p className="text-white/60 text-xs sm:text-sm">8 Rue de Dijon</p>
            <p className="text-primary font-bold text-lg sm:text-xl mt-1">75012 Paris</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.9 }}
            whileHover={{ scale: 1.05, y: -5 }}
            className="bg-gradient-to-b from-[#161616] to-[#0a0a0a] border border-white/10 hover:border-primary/50 rounded-xl sm:rounded-2xl p-5 sm:p-6 lg:p-8 text-center w-full sm:w-[200px] lg:w-[280px] transition-all duration-300"
          >
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Smartphone className="text-primary mx-auto mb-3 sm:mb-4" size={32} />
            </motion.div>
            <h4 className="font-heading font-semibold text-base sm:text-lg lg:text-xl mb-1 sm:mb-2">Téléphone</h4>
            <p className="text-white/60 text-xs sm:text-sm">Appelez-nous</p>
            <a href="tel:+33144739373" className="text-primary font-bold text-base sm:text-lg lg:text-xl mt-1 block hover:underline">
              +33 1 44 73 93 73
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
