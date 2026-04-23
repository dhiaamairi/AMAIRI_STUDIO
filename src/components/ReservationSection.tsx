import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Calendar, Clock, Users, Send, Check } from 'lucide-react';

export default function ReservationSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
    message: ''
  });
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
      setFormData({ name: '', email: '', phone: '', date: '', time: '', guests: '2', message: '' });
    } catch (err) {
      console.error('Error submitting reservation:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="reservation" ref={sectionRef} className="py-24 px-4 relative">
      {/* Section Divider */}
      <div className="red-line-divider w-full max-w-4xl mx-auto mb-24" />

      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-medium tracking-widest uppercase mb-4 block">
            Réservation
          </span>
          <h2 className="font-display text-5xl sm:text-6xl mb-4">Réservez Votre Table</h2>
          <p className="text-white/60 max-w-xl mx-auto">
            Garantissez votre place pour une expérience culinaire inoubliable
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          onSubmit={handleSubmit}
          className="bg-card/50 backdrop-blur-sm border border-white/10 rounded-2xl p-8 sm:p-12"
        >
          {isSubmitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-12"
            >
              <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Check size={40} className="text-primary" />
              </div>
              <h3 className="font-display text-3xl mb-4">Réservation Confirmée !</h3>
              <p className="text-white/60">Nous avons bien reçu votre demande. Vous recevrez une confirmation par email.</p>
              <button
                type="button"
                onClick={() => setIsSubmitted(false)}
                className="mt-6 text-primary hover:underline"
              >
                Faire une nouvelle réservation
              </button>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-white/70 text-sm font-medium">Nom complet</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/30 transition-all duration-300"
                  placeholder="Votre nom"
                />
              </div>

              <div className="space-y-2">
                <label className="text-white/70 text-sm font-medium">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/30 transition-all duration-300"
                  placeholder="votre@email.com"
                />
              </div>

              <div className="space-y-2">
                <label className="text-white/70 text-sm font-medium">Téléphone</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/30 transition-all duration-300"
                  placeholder="06 XX XX XX XX"
                />
              </div>

              <div className="space-y-2">
                <label className="text-white/70 text-sm font-medium flex items-center gap-2">
                  <Users size={16} className="text-primary" /> Nombre de personnes
                </label>
                <select
                  name="guests"
                  value={formData.guests}
                  onChange={handleChange}
                  className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white transition-all duration-300"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8].map(n => (
                    <option key={n} value={n}>{n} personne{n > 1 ? 's' : ''}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-white/70 text-sm font-medium flex items-center gap-2">
                  <Calendar size={16} className="text-primary" /> Date
                </label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                  className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white transition-all duration-300"
                />
              </div>

              <div className="space-y-2">
                <label className="text-white/70 text-sm font-medium flex items-center gap-2">
                  <Clock size={16} className="text-primary" /> Heure
                </label>
                <select
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  required
                  className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white transition-all duration-300"
                >
                  <option value="">Choisir une heure</option>
                  {['11:30', '12:00', '12:30', '13:00', '13:30', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30', '22:00'].map(time => (
                    <option key={time} value={time}>{time}</option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2 space-y-2">
                <label className="text-white/70 text-sm font-medium">Message (optionnel)</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={3}
                  className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/30 transition-all duration-300 resize-none"
                  placeholder="Allergies, occasions spéciales..."
                />
              </div>

              <div className="sm:col-span-2">
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full glow-btn flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <span className="animate-spin">⏳</span>
                  ) : (
                    <>
                      <Send size={18} />
                      Confirmer la Réservation
                    </>
                  )}
                </motion.button>
              </div>
            </div>
          )}
        </motion.form>
      </div>
    </section>
  );
}
