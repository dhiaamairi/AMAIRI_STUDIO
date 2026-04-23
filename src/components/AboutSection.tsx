import { useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { MapPin, Clock, Phone, Award, Users, Utensils } from 'lucide-react';

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start']
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [30, -30]);
  const textY = useTransform(scrollYProgress, [0, 1], [20, -20]);

  const stats = [
    { icon: Users, value: '20+', label: "Années d'expérience" },
    { icon: Utensils, value: '90+', label: 'Plats au menu' },
    { icon: Award, value: '4.4', label: 'Note Google' },
  ];

  return (
    <section ref={sectionRef} className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.03] to-transparent" />
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute top-1/4 -right-32 w-64 sm:w-96 lg:w-[500px] h-64 sm:h-96 lg:h-[500px] bg-primary/20 rounded-full blur-[100px] sm:blur-[150px]"
        />
      </div>

      {/* Section Divider */}
      <div className="relative w-full max-w-5xl mx-auto mb-12 sm:mb-16 lg:mb-24">
        <div className="h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
        <motion.div
          animate={{ x: ['-100%', '100%'] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
          className="absolute top-0 left-0 w-1/3 h-px bg-gradient-to-r from-transparent via-white/80 to-transparent"
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-20 items-center">
          
          {/* Image Side */}
          <motion.div
            style={{ y: imageY }}
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative order-2 lg:order-1"
          >
            {/* Decorative Elements - Hidden on mobile */}
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
              className="hidden sm:block absolute -top-6 -left-6 lg:-top-8 lg:-left-8 w-20 h-20 lg:w-32 lg:h-32 border border-primary/30 rounded-full"
            />
            <motion.div
              animate={{ rotate: [360, 0] }}
              transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
              className="hidden sm:block absolute -bottom-4 -right-4 lg:-bottom-8 lg:-right-8 w-16 h-16 lg:w-24 lg:h-24 border border-primary/20 rounded-full"
            />
            
            {/* Main Image Container */}
            <div className="relative group">
              {/* Glow Behind */}
              <motion.div
                animate={{ opacity: [0.2, 0.4, 0.2] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -inset-2 sm:-inset-4 bg-primary/20 rounded-2xl sm:rounded-3xl blur-xl sm:blur-2xl"
              />
              
              {/* Image Frame */}
              <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden border border-white/10 group-hover:border-primary/50 transition-all duration-500 shadow-xl sm:shadow-2xl shadow-black/50">
                <motion.img
                  src="/uploads/restaurant-facade.jpg"
                  alt="L'Escale de Bercy - Restaurant"
                  className="w-full h-[280px] sm:h-[350px] md:h-[400px] lg:h-[500px] object-cover"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.6 }}
                />
                
                {/* Overlay Gradients */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
                <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Vignette */}
                <div className="absolute inset-0 shadow-[inset_0_0_60px_rgba(0,0,0,0.4)] sm:shadow-[inset_0_0_100px_rgba(0,0,0,0.5)]" />
                
                {/* Badge */}
                <motion.div
                  initial={{ scale: 0, rotate: -20 }}
                  animate={isInView ? { scale: 1, rotate: 0 } : {}}
                  transition={{ delay: 0.5, type: 'spring' }}
                  className="absolute top-3 left-3 sm:top-6 sm:left-6"
                >
                  <div className="px-3 py-1.5 sm:px-4 sm:py-2 bg-primary/90 backdrop-blur-sm rounded-full border border-red-400/30 shadow-lg shadow-primary/50">
                    <span className="font-bold text-xs sm:text-sm tracking-wide">DEPUIS 2005</span>
                  </div>
                </motion.div>

                {/* Location Badge */}
                <motion.div
                  initial={{ y: 30, opacity: 0 }}
                  animate={isInView ? { y: 0, opacity: 1 } : {}}
                  transition={{ delay: 0.7 }}
                  className="absolute bottom-3 left-3 right-3 sm:bottom-6 sm:left-6 sm:right-6"
                >
                  <div className="bg-black/80 backdrop-blur-md rounded-xl sm:rounded-2xl p-3 sm:p-4 border border-white/10">
                    <div className="flex items-center gap-2 sm:gap-3">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary/20 rounded-lg sm:rounded-xl flex items-center justify-center flex-shrink-0">
                        <MapPin className="text-primary" size={20} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-white font-semibold text-sm sm:text-base truncate">8 Rue de Dijon</p>
                        <p className="text-white/60 text-xs sm:text-sm">75012 Paris, France</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            style={{ y: textY }}
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 lg:order-2"
          >
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
              className="inline-block text-primary text-xs sm:text-sm font-semibold tracking-[0.15em] sm:tracking-[0.2em] uppercase mb-3 sm:mb-4"
            >
              Notre Restaurant
            </motion.span>
            
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 }}
              className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-4 sm:mb-6 leading-tight"
            >
              <span className="text-white">L'Escale</span>
              <br />
              <span className="text-primary drop-shadow-[0_0_20px_rgba(193,18,31,0.4)]">de Bercy</span>
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5 }}
              className="text-white/60 text-sm sm:text-base lg:text-lg leading-relaxed mb-6 sm:mb-8"
            >
              Depuis 2005, nous vous accueillons au cœur du 12ème arrondissement de Paris.
              Notre passion pour la cuisine de qualité et notre engagement envers nos clients
              font de L'Escale de Bercy une référence du street food parisien.
            </motion.p>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6 }}
              className="grid grid-cols-3 gap-2 sm:gap-4 mb-6 sm:mb-8"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.7 + index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="bg-gradient-to-b from-[#161616] to-[#0a0a0a] rounded-xl sm:rounded-2xl p-3 sm:p-4 border border-white/10 hover:border-primary/50 transition-all duration-300 text-center"
                >
                  <stat.icon className="text-primary mx-auto mb-1 sm:mb-2" size={20} />
                  <p className="font-display text-xl sm:text-2xl lg:text-3xl text-primary">{stat.value}</p>
                  <p className="text-white/50 text-[10px] sm:text-xs lg:text-sm leading-tight">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>

            {/* Info Items */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.8 }}
              className="space-y-3 sm:space-y-4"
            >
              <div className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 bg-white/5 rounded-lg sm:rounded-xl border border-white/10 hover:border-primary/30 transition-colors">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary/20 rounded-lg sm:rounded-xl flex items-center justify-center flex-shrink-0">
                  <Clock className="text-primary" size={20} />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm sm:text-base">Ouvert 7j/7</p>
                  <p className="text-white/60 text-xs sm:text-sm">10h00 - 02h00</p>
                </div>
              </div>
              
              <a 
                href="tel:+33144739373"
                className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 bg-white/5 rounded-lg sm:rounded-xl border border-white/10 hover:border-primary/30 hover:bg-white/10 transition-all group"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary/20 rounded-lg sm:rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-primary/30 transition-colors">
                  <Phone className="text-primary" size={20} />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm sm:text-base">Appelez-nous</p>
                  <p className="text-primary text-xs sm:text-sm group-hover:underline">+33 1 44 73 93 73</p>
                </div>
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
