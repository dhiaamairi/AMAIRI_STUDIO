import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, Check } from 'lucide-react';

export default function LocationSection() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Simulate a short delay for UX
      await new Promise(resolve => setTimeout(resolve, 1000));
      setIsSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
    } catch (err) {
      console.error('Error submitting contact:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const openingHours = [
    { day: 'Lundi', hours: '10:00 - 02:00' },
    { day: 'Mardi', hours: '10:00 - 02:00' },
    { day: 'Mercredi', hours: '10:00 - 02:00' },
    { day: 'Jeudi', hours: '10:00 - 02:00' },
    { day: 'Vendredi', hours: '10:00 - 02:00' },
    { day: 'Samedi', hours: '10:00 - 02:00' },
    { day: 'Dimanche', hours: '10:00 - 02:00' },
  ];

  return (
    <section id="contact" ref={sectionRef} className="py-24 px-4 relative">
      {/* Section Divider */}
      <div className="red-line-divider w-full max-w-4xl mx-auto mb-24" />

      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-medium tracking-widest uppercase mb-4 block">
            Nous Trouver
          </span>
          <h2 className="font-display text-5xl sm:text-6xl mb-4">Notre Adresse</h2>
          <p className="text-white/60 max-w-xl mx-auto">
            Venez nous rendre visite au cœur du 12ème arrondissement
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative rounded-2xl overflow-hidden h-[400px] lg:h-full min-h-[400px]"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2626.2!2d2.3833!3d48.8400!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e6720a4e5b8b1f%3A0x0!2s8%20Rue%20de%20Dijon%2C%2075012%20Paris%2C%20France!5e0!3m2!1sfr!2sfr!4v1600000000000!5m2!1sfr!2sfr"
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'grayscale(100%) invert(92%) contrast(83%)' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="absolute inset-0 pointer-events-none border-2 border-primary/30 rounded-2xl" />
          </motion.div>

          {/* Info & Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-6"
          >
            {/* Info Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-card/50 border border-white/10 rounded-xl p-6 group hover:border-primary/50 transition-all duration-300">
                <MapPin className="text-primary mb-3" size={24} />
                <h3 className="font-heading font-semibold mb-1">Adresse</h3>
                <p className="text-white/60 text-sm">8 Rue de Dijon<br />75012 Paris, France</p>
              </div>

              <div className="bg-card/50 border border-white/10 rounded-xl p-6 group hover:border-primary/50 transition-all duration-300">
                <Phone className="text-primary mb-3" size={24} />
                <h3 className="font-heading font-semibold mb-1">Téléphone</h3>
                <a href="tel:+33144739373" className="text-white/60 text-sm hover:text-primary transition-colors">
                  +33 1 44 73 93 73
                </a>
              </div>

              <div className="bg-card/50 border border-white/10 rounded-xl p-6 group hover:border-primary/50 transition-all duration-300">
                <Mail className="text-primary mb-3" size={24} />
                <h3 className="font-heading font-semibold mb-1">Email</h3>
                <p className="text-white/60 text-sm">contact@lescaledebercy.fr</p>
              </div>

              <div className="bg-card/50 border border-white/10 rounded-xl p-6 group hover:border-primary/50 transition-all duration-300">
                <Clock className="text-primary mb-3" size={24} />
                <h3 className="font-heading font-semibold mb-1">Horaires</h3>
                <p className="text-white/60 text-sm">Tous les jours<br /><span className="text-primary font-semibold">10h00 - 02h00</span></p>
              </div>
            </div>

            {/* Opening Hours Detail */}
            <div className="bg-card/50 border border-white/10 rounded-xl p-6">
              <h3 className="font-heading text-lg font-semibold mb-4 flex items-center gap-2">
                <Clock size={20} className="text-primary" />
                Horaires d'ouverture
              </h3>
              <div className="grid grid-cols-2 gap-2">
                {openingHours.map((item) => (
                  <div key={item.day} className="flex justify-between text-sm py-1">
                    <span className="text-white/60">{item.day}</span>
                    <span className="text-white font-medium">{item.hours}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-card/50 border border-white/10 rounded-xl p-6">
              <h3 className="font-heading text-xl font-semibold mb-4">Nous Contacter</h3>

              {isSubmitted ? (
                <div className="text-center py-8">
                  <Check className="text-primary mx-auto mb-3" size={40} />
                  <p className="text-white/80">Message envoyé avec succès !</p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="mt-4 text-primary hover:underline text-sm"
                  >
                    Envoyer un autre message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <input
                    type="text"
                    placeholder="Votre nom"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/30 transition-all duration-300"
                  />
                  <input
                    type="email"
                    placeholder="Votre email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/30 transition-all duration-300"
                  />
                  <textarea
                    placeholder="Votre message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    rows={4}
                    className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/30 transition-all duration-300 resize-none"
                  />
                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full glow-btn flex items-center justify-center gap-2"
                  >
                    <Send size={18} />
                    Envoyer
                  </motion.button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
