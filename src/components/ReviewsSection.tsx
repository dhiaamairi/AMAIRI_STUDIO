import { useState, useEffect, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { getAllReviews, type Review } from '../data/menuData';

export default function ReviewsSection() {
  const [reviews] = useState<Review[]>(getAllReviews());
  const [currentIndex, setCurrentIndex] = useState(0);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  useEffect(() => {
    if (reviews.length === 0) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % reviews.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [reviews.length]);

  const avgRating = reviews.length > 0
    ? reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length
    : 4.4;

  const nextReview = () => setCurrentIndex((prev) => (prev + 1) % reviews.length);
  const prevReview = () => setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);

  return (
    <section id="reviews" ref={sectionRef} className="py-24 px-4 relative">
      {/* Section Divider */}
      <div className="red-line-divider w-full max-w-4xl mx-auto mb-24" />

      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-medium tracking-widest uppercase mb-4 block">
            Témoignages
          </span>
          <h2 className="font-display text-5xl sm:text-6xl mb-8">Ce Que Disent Nos Clients</h2>

          {/* Rating Display */}
          <div className="flex items-center justify-center gap-4">
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <motion.div
                  key={star}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.5 + star * 0.1, type: 'spring' }}
                >
                  <Star
                    size={32}
                    className={star <= Math.round(avgRating) ? 'fill-primary text-primary' : 'text-white/20'}
                  />
                </motion.div>
              ))}
            </div>
            <div className="text-left">
              <span className="font-display text-4xl text-primary">{avgRating.toFixed(1)}</span>
              <p className="text-white/60 text-sm">330+ avis Google</p>
            </div>
          </div>
        </motion.div>

        {/* Reviews Carousel */}
        {reviews.length > 0 && (
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
                className="bg-card/50 backdrop-blur-sm border border-white/10 rounded-2xl p-8 sm:p-12 relative"
              >
                <Quote className="absolute top-6 left-6 text-primary/20" size={60} />

                <div className="relative z-10">
                  <div className="flex items-center gap-1 mb-6 justify-center">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        size={20}
                        className={star <= reviews[currentIndex].rating ? 'fill-primary text-primary' : 'text-white/20'}
                      />
                    ))}
                  </div>

                  <p className="text-xl sm:text-2xl text-white/90 font-light text-center mb-8 leading-relaxed">
                    "{reviews[currentIndex].comment}"
                  </p>

                  <div className="text-center">
                    <p className="font-heading text-lg font-semibold text-primary">
                      {reviews[currentIndex].author}
                    </p>
                    <p className="text-white/50 text-sm">Client vérifié</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <button
                onClick={prevReview}
                className="w-12 h-12 rounded-full bg-white/5 hover:bg-primary/20 border border-white/10 hover:border-primary/50 flex items-center justify-center transition-all duration-300"
              >
                <ChevronLeft size={24} />
              </button>

              <div className="flex gap-2">
                {reviews.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentIndex(i)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${i === currentIndex
                        ? 'w-8 bg-primary shadow-[0_0_10px_rgba(193,18,31,0.8)]'
                        : 'bg-white/20 hover:bg-white/40'
                      }`}
                  />
                ))}
              </div>

              <button
                onClick={nextReview}
                className="w-12 h-12 rounded-full bg-white/5 hover:bg-primary/20 border border-white/10 hover:border-primary/50 flex items-center justify-center transition-all duration-300"
              >
                <ChevronRight size={24} />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
