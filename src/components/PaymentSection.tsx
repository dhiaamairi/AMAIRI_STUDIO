import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { CreditCard, Wallet, Gift } from 'lucide-react';

const paymentMethods = [
  { name: 'Swile', icon: Wallet, color: '#FF6B35' },
  { name: 'Up', icon: CreditCard, color: '#00B4D8' },
  { name: 'Ticket Restaurant®', icon: Gift, color: '#E63946' },
  { name: 'Pluxee', icon: Wallet, color: '#7209B7' },
  { name: 'Bimpli', icon: CreditCard, color: '#06D6A0' },
];

export default function PaymentSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section ref={sectionRef} className="py-16 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <span className="text-primary text-sm font-medium tracking-widest uppercase mb-4 block">
            Paiement Flexible
          </span>
          <h2 className="font-display text-4xl sm:text-5xl mb-4">Titres-Restaurant Acceptés</h2>
          <p className="text-white/60 max-w-xl mx-auto">
            Nous acceptons tous les principaux titres-restaurant pour votre confort
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-6">
          {paymentMethods.map((method, index) => (
            <motion.div
              key={method.name}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="group relative bg-card border border-white/10 rounded-xl p-6 min-w-[140px] cursor-pointer overflow-hidden"
            >
              {/* Glow effect */}
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500"
                style={{ background: `radial-gradient(circle at center, ${method.color}, transparent 70%)` }}
              />
              
              <div className="relative z-10 flex flex-col items-center gap-3">
                <motion.div
                  animate={{ 
                    boxShadow: isInView 
                      ? [`0 0 0px ${method.color}`, `0 0 20px ${method.color}`, `0 0 0px ${method.color}`]
                      : '0 0 0px transparent'
                  }}
                  transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                  className="w-14 h-14 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: `${method.color}20`, border: `2px solid ${method.color}40` }}
                >
                  <method.icon size={28} style={{ color: method.color }} />
                </motion.div>
                <span className="font-medium text-white/80 group-hover:text-white transition-colors text-center text-sm">
                  {method.name}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
