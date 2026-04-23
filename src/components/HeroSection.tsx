import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function HeroSection() {
  const headlineRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (headlineRef.current) {
      const chars = headlineRef.current.querySelectorAll('.char');
      gsap.fromTo(chars,
        { opacity: 0, y: 50, rotateX: -90 },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          duration: 0.8,
          stagger: 0.03,
          ease: 'back.out(1.7)',
          delay: 0.5
        }
      );
    }
  }, []);

  const headline = "Street Food Chic au Cœur de Paris";
  const words = headline.split(' ');

  return (
    <section id="hero" className="relative min-h-screen pt-28 lg:pt-32 flex items-center justify-center overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="/videos/hero.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-[#0B0B0B]" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-black/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full py-20">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-4 sm:mb-6"
        >
          <span className="inline-block px-3 py-1.5 sm:px-4 sm:py-2 border border-primary/50 text-primary text-xs sm:text-sm font-medium tracking-widest uppercase">
            Halal • Street Food • Paris 12ème
          </span>
        </motion.div>

        <h1 ref={headlineRef} className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl mb-6 sm:mb-8 leading-tight">
          <span className="animated-underline inline-block">
            {words.map((word, wi) => (
              <span key={wi} className="inline-block mr-2 sm:mr-3 lg:mr-4">
                {word.split('').map((char, ci) => (
                  <span key={ci} className="char inline-block" style={{ perspective: '1000px' }}>
                    {char}
                  </span>
                ))}
              </span>
            ))}
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="text-sm sm:text-base md:text-lg lg:text-xl text-white/70 mb-8 sm:mb-10 lg:mb-12 max-w-2xl mx-auto font-light px-4"
        >
          Tacos, Burgers, Sandwiches, Couscous et bien plus encore.
          Ouvert tous les jours de 10h à 02h.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 px-4"
        >
          <Link to="/commander" className="glow-btn w-full sm:w-auto text-center">
            Commander en Ligne
          </Link>
          <a
            href="tel:+33144739373"
            className="glow-btn w-full sm:w-auto text-center bg-white/5 border border-white/20 text-white hover:bg-white/10 hover:border-white/40 shadow-none transition-all duration-300"
          >
            <Phone size={16} className="sm:hidden md:inline" />
            <span>+33 1 44 73 93 73</span>
          </a>
        </motion.div>

        {/* Location Badge - Mobile */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5 }}
          className="mt-8 sm:mt-12 flex items-center justify-center gap-2 text-white/50 text-xs sm:text-sm"
        >
          <MapPin size={14} className="text-primary" />
          <span>8 Rue de Dijon, 75012 Paris</span>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        className="absolute bottom-4 sm:bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-5 h-8 sm:w-6 sm:h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-1.5 sm:p-2"
        >
          <motion.div
            animate={{ opacity: [1, 0, 1], y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1 h-1 sm:w-1.5 sm:h-1.5 bg-primary rounded-full"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
