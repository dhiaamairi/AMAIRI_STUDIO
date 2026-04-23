import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft, CreditCard, Banknote, CheckCircle2, ChevronRight,
  MapPin, Phone, User, Mail, Clock, Shield, Truck, Zap, Lock,
  Home, RotateCcw, Star, Package
} from 'lucide-react';
import { useOrder } from '../context/OrderContext';

// ─── localStorage helpers ──────────────────────────────────────────────────────
const LS_KEY = 'escale_bercy_user_info';

function saveToStorage(data: FormData) {
  try { localStorage.setItem(LS_KEY, JSON.stringify(data)); } catch { /* storage unavailable */ }
}

function loadFromStorage(): FormData | null {
  try {
    const raw = localStorage.getItem(LS_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
}

// ─── Types ────────────────────────────────────────────────────────────────────
type PaymentMethod = 'online' | 'cash' | null;
type Step = 'method' | 'details' | 'confirm' | 'success';

interface FormData {
  name: string;
  phone: string;
  email: string;
  address: string;
  note: string;
}

const EMPTY_FORM: FormData = { name: '', phone: '', email: '', address: '', note: '' };

// ─── Random order ID (stable per render) ─────────────────────────────────────
function useOrderId() {
  const [orderId] = useState(() => `#${Math.floor(Math.random() * 90000 + 10000)}`);
  return orderId;
}

// ─── Confetti particle data (generated once at module level) ──────────────────
const CONFETTI_COLORS = ['#C1121F', '#FF6B35', '#06C167', '#FFD700', '#FFF', '#9B59B6'];
const CONFETTI_PARTICLES = Array.from({ length: 32 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  delay: Math.random() * 0.8,
  scale: 0.4 + Math.random() * 0.8,
  color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
  rotation: Math.random() * 360,
  shape: Math.random() > 0.5 ? 'circle' as const : 'rect' as const,
  duration: 2 + Math.random() * 1.5,
}));

function Confetti() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-[300]">
      {CONFETTI_PARTICLES.map(p => (
        <motion.div
          key={p.id}
          initial={{ y: -20, x: `${p.x}vw`, opacity: 1, rotate: 0, scale: p.scale }}
          animate={{ y: '110vh', opacity: [1, 1, 0], rotate: p.rotation * 4 }}
          transition={{ duration: p.duration, delay: p.delay, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="absolute top-0"
          style={{
            width: p.shape === 'circle' ? 8 : 10,
            height: p.shape === 'circle' ? 8 : 5,
            borderRadius: p.shape === 'circle' ? '50%' : 2,
            backgroundColor: p.color,
          }}
        />
      ))}
    </div>
  );
}

// ─── Step indicator ───────────────────────────────────────────────────────────
function StepIndicator({ current }: { current: Step }) {
  const steps: { id: Step; label: string; emoji: string }[] = [
    { id: 'method', label: 'Paiement', emoji: '💳' },
    { id: 'details', label: 'Livraison', emoji: '📍' },
    { id: 'confirm', label: 'Valider', emoji: '✅' },
  ];
  const idx = (s: Step) => steps.findIndex(x => x.id === s);
  const cur = idx(current === 'success' ? 'confirm' : current);

  return (
    <div className="flex items-center justify-center mb-10">
      {steps.map((s, i) => (
        <div key={s.id} className="flex items-center">
          <div className="flex flex-col items-center">
            <motion.div
              animate={{
                backgroundColor: i <= cur ? '#C1121F' : 'rgba(255,255,255,0.06)',
                borderColor: i <= cur ? '#C1121F' : 'rgba(255,255,255,0.1)',
                boxShadow: i === cur ? '0 0 20px rgba(193,18,31,0.5)' : 'none',
                scale: i === cur ? 1.12 : 1,
              }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="w-10 h-10 rounded-full border-2 flex items-center justify-center font-bold text-sm"
            >
              {i < cur
                ? <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}><CheckCircle2 size={16} className="text-white" /></motion.div>
                : <span className={i <= cur ? 'text-white' : 'text-white/25'}>{s.emoji}</span>
              }
            </motion.div>
            <span className={`text-[9px] mt-1.5 font-bold tracking-widest uppercase transition-colors duration-300 ${i <= cur ? 'text-primary' : 'text-white/20'}`}>
              {s.label}
            </span>
          </div>
          {i < steps.length - 1 && (
            <div className="relative h-0.5 w-14 sm:w-20 mx-2 mb-5 rounded-full overflow-hidden bg-white/8">
              <motion.div
                animate={{ scaleX: i < cur ? 1 : 0 }}
                initial={{ scaleX: 0 }}
                transition={{ duration: 0.5, ease: 'easeInOut' }}
                className="absolute inset-0 origin-left rounded-full"
                style={{ background: 'linear-gradient(90deg, #C1121F, #FF6B35)' }}
              />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

// ─── Payment method card ──────────────────────────────────────────────────────
function MethodCard({ icon, title, subtitle, badge, color, features, selected, onClick }: {
  icon: React.ElementType; title: string; subtitle: string;
  badge?: string; color: string; features: string[];
  selected: boolean; onClick: () => void;
}) {
  const IconComponent = icon as any;
  return (
    <motion.button
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.985 }}
      onClick={onClick}
      className={`relative w-full text-left rounded-2xl border-2 overflow-hidden transition-all duration-300 p-5 sm:p-6
        ${selected ? 'border-primary' : 'border-white/8 hover:border-white/15 bg-white/[0.025]'}`}
      style={selected ? { boxShadow: `0 0 40px ${color}25, 0 8px 32px rgba(0,0,0,0.3)` } : {}}
    >
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="absolute inset-0 pointer-events-none"
            style={{ background: `radial-gradient(ellipse at 20% 50%, ${color}12 0%, transparent 65%)` }}
          />
        )}
      </AnimatePresence>

      <div className="relative z-10">
        <div className="flex items-center gap-4 mb-0">
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 transition-all duration-300"
            style={{
              background: `linear-gradient(135deg, ${color}20, ${color}08)`,
              border: `1px solid ${color}25`,
              boxShadow: selected ? `0 0 20px ${color}30` : 'none'
            }}>
            <IconComponent size={26} style={{ color }} />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-0.5">
              <h3 className="font-display text-lg text-white leading-tight">{title}</h3>
              {badge && (
                <span className="text-[8px] font-extrabold uppercase tracking-[0.2em] px-2 py-0.5 rounded-full shrink-0"
                  style={{ background: `${color}20`, color, border: `1px solid ${color}30` }}>
                  {badge}
                </span>
              )}
            </div>
            <p className="text-white/45 text-xs leading-relaxed">{subtitle}</p>
          </div>
          <motion.div
            animate={{
              borderColor: selected ? '#C1121F' : 'rgba(255,255,255,0.15)',
              backgroundColor: selected ? '#C1121F' : 'transparent',
            }}
            transition={{ duration: 0.2 }}
            className="w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0"
          >
            {selected && <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-2 h-2 rounded-full bg-white" />}
          </motion.div>
        </div>

        <AnimatePresence>
          {selected && (
            <motion.div
              initial={{ opacity: 0, height: 0, marginTop: 0 }}
              animate={{ opacity: 1, height: 'auto', marginTop: 14 }}
              exit={{ opacity: 0, height: 0, marginTop: 0 }}
              className="overflow-hidden"
            >
              <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/8">
                {features.map(f => (
                  <span key={f} className="flex items-center gap-1 text-[10px] text-white/50 px-2.5 py-1 rounded-full bg-white/5 border border-white/8">
                    {f}
                  </span>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.button>
  );
}

// ─── Input field ──────────────────────────────────────────────────────────────
function Field({ label, icon, value, onChange, type = 'text', placeholder, required, error }: {
  label: string; icon: React.ElementType; value: string;
  onChange: (v: string) => void; type?: string;
  placeholder?: string; required?: boolean; error?: string;
}) {
  const [focused, setFocused] = useState(false);
  const IconComponent = icon as any;
  return (
    <div>
      <label className="text-[10px] uppercase tracking-[0.15em] font-bold mb-1.5 flex items-center gap-1.5 transition-colors duration-200"
        style={{ color: focused ? '#C1121F' : 'rgba(255,255,255,0.35)' }}>
        <IconComponent size={9} />{label}{required && <span className="text-primary">*</span>}
      </label>
      <div className="relative">
        <input
          type={type} value={value} onChange={e => onChange(e.target.value)}
          placeholder={placeholder} required={required}
          onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
          className={`w-full bg-white/[0.04] border rounded-xl px-4 py-3.5 text-white text-sm placeholder-white/20
            focus:outline-none transition-all duration-300
            ${error ? 'border-primary/70 bg-primary/5' : focused ? 'border-primary/50 bg-white/[0.07]' : 'border-white/10 hover:border-white/18'}`}
        />
      </div>
      <AnimatePresence>
        {error && (
          <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="text-primary text-[10px] mt-1 font-semibold">{error}</motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Pre-fill notification banner ─────────────────────────────────────────────
function PrefillBanner({ saved, onAccept, onDismiss }: { saved: FormData; onAccept: () => void; onDismiss: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -12, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -8 }}
      className="mb-6 p-4 rounded-2xl border border-primary/25 bg-primary/8 flex items-start gap-3"
    >
      <div className="w-9 h-9 rounded-xl bg-primary/15 border border-primary/25 flex items-center justify-center shrink-0 mt-0.5">
        <RotateCcw size={16} className="text-primary" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-white text-sm font-semibold mb-0.5">Informations sauvegardées 👋</p>
        <p className="text-white/50 text-xs leading-relaxed">
          Bonjour <strong className="text-white/80">{saved.name.split(' ')[0]}</strong> ! Voulez-vous utiliser vos informations précédentes ?
        </p>
        <div className="flex gap-2 mt-3">
          <button onClick={onAccept}
            className="text-xs font-bold px-4 py-1.5 rounded-full bg-primary text-white hover:bg-red-600 transition-colors">
            Oui, remplir
          </button>
          <button onClick={onDismiss}
            className="text-xs font-bold px-4 py-1.5 rounded-full bg-white/8 text-white/60 hover:bg-white/12 transition-colors">
            Non merci
          </button>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Order summary sidebar ─────────────────────────────────────────────────────
function OrderSummary({ cartTotal, deliveryFee, grandTotal }: { cartTotal: number; deliveryFee: number; grandTotal: number }) {
  const { state } = useOrder();
  const { cart } = state;

  return (
    <div className="sticky top-28 space-y-5">
      <div>
        <p className="text-[9px] uppercase tracking-[0.2em] font-extrabold text-white/25 mb-4">Votre commande</p>
        <div className="space-y-2 max-h-52 overflow-y-auto scrollbar-hide">
          {cart.map(meal => (
            <motion.div
              key={meal.id}
              layout
              className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/6 group hover:border-primary/20 transition-all duration-200"
            >
              <div className="w-9 h-9 rounded-xl bg-primary/10 border border-primary/15 flex items-center justify-center shrink-0 text-sm">
                {meal.quantity > 1
                  ? <span className="text-primary font-extrabold text-xs">{meal.quantity}×</span>
                  : '🍽'}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-white/85 text-xs font-semibold line-clamp-1 leading-tight">{meal.item.name}</p>
                {meal.supplements.length > 0 && (
                  <p className="text-white/30 text-[10px] line-clamp-1 mt-0.5">{meal.supplements.map(s => s.name).join(' · ')}</p>
                )}
              </div>
              <span className="text-white/60 text-xs font-mono font-bold shrink-0">
                {(meal.totalPrice * meal.quantity).toFixed(2)}€
              </span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Price breakdown */}
      <div className="rounded-2xl border border-white/8 bg-white/[0.025] p-4 space-y-2.5">
        <div className="flex justify-between text-xs text-white/45">
          <span>Sous-total</span>
          <span className="font-mono">{cartTotal.toFixed(2)}€</span>
        </div>
        <div className="flex justify-between text-xs">
          <span className="flex items-center gap-1.5 text-white/45"><Truck size={11} />Livraison</span>
          {deliveryFee === 0
            ? <span className="text-green-400 font-bold text-xs">🎉 Gratuite</span>
            : <span className="text-white/45 font-mono">{deliveryFee.toFixed(2)}€</span>}
        </div>
        {deliveryFee > 0 && (
          <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${Math.min((cartTotal / 20) * 100, 100)}%` }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="h-full rounded-full bg-gradient-to-r from-primary to-orange-400"
            />
          </div>
        )}
        {deliveryFee > 0 && (
          <p className="text-white/25 text-[10px]">
            Encore {(20 - cartTotal).toFixed(2)}€ pour la livraison gratuite
          </p>
        )}
        <div className="pt-2 border-t border-white/8 flex justify-between items-baseline">
          <span className="text-white/60 font-semibold text-sm">Total</span>
          <span className="text-primary font-display text-2xl">{grandTotal.toFixed(2)}€</span>
        </div>
      </div>

      {/* Trust badges */}
      <div className="space-y-2">
        {[
          { icon: Shield, label: 'Paiement 100% sécurisé' },
          { icon: Clock, label: 'Livraison 20–40 min' },
          { icon: Package, label: 'Préparation à la commande' },
        ].map(({ icon: Ico, label }) => (
          <div key={label} className="flex items-center gap-2.5 text-white/25 text-[10px]">
            <Ico size={11} className="text-primary/50 shrink-0" />
            {label}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Success page ─────────────────────────────────────────────────────────────
function SuccessScreen({ orderId, form, method, grandTotal, onBack }: {
  orderId: string; form: FormData; method: PaymentMethod; grandTotal: number; onBack: () => void;
}) {
  const shouldReduceMotion = useReducedMotion();
  const [showConfetti, setShowConfetti] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setShowConfetti(false), 3000);
    return () => clearTimeout(t);
  }, []);

  const steps = [
    { icon: '✅', label: 'Commande reçue', done: true },
    { icon: '👨‍🍳', label: 'En préparation', done: false, active: true },
    { icon: '🛵', label: 'En livraison', done: false },
    { icon: '🏠', label: 'Livré', done: false },
  ];

  return (
    <>
      {showConfetti && !shouldReduceMotion && <Confetti />}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="w-full max-w-lg mx-auto text-center py-6"
      >
        {/* Success icon */}
        <div className="relative inline-flex mb-8">
          <motion.div
            animate={{ scale: [1, 1.18, 1], opacity: [0.2, 0.5, 0.2] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-0 rounded-full"
            style={{ background: 'radial-gradient(circle, rgba(34,197,94,0.35) 0%, transparent 70%)' }}
          />
          <motion.div
            initial={{ scale: 0, rotate: -90 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 180, damping: 14, delay: 0.1 }}
            className="relative w-32 h-32 rounded-full flex items-center justify-center"
            style={{
              background: 'linear-gradient(135deg, #22c55e, #16a34a)',
              boxShadow: '0 0 80px rgba(34,197,94,0.45), 0 20px 60px rgba(0,0,0,0.4)',
            }}
          >
            <motion.div
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.5 }}
            >
              <CheckCircle2 size={56} className="text-white" />
            </motion.div>
          </motion.div>
        </div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="font-display text-4xl sm:text-5xl text-white mb-2 leading-tight"
        >
          Commande <span className="text-green-400">confirmée !</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45 }}
          className="text-white/50 text-sm mb-8 max-w-xs mx-auto leading-relaxed"
        >
          Merci <strong className="text-white/80">{form.name.split(' ')[0]}</strong> ! Votre commande a bien été reçue et sera préparée dans les plus brefs délais.
        </motion.p>

        {/* Order details card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, type: 'spring', stiffness: 200, damping: 20 }}
          className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 mb-6 text-left space-y-3"
        >
          <div className="flex items-center justify-between pb-3 border-b border-white/8">
            <div>
              <p className="text-white/30 text-[9px] uppercase tracking-[0.2em] font-bold">N° de commande</p>
              <p className="text-primary text-2xl font-display font-bold tracking-widest mt-0.5">{orderId}</p>
            </div>
            <div className="text-right">
              <p className="text-white/30 text-[9px] uppercase tracking-[0.2em] font-bold">Total payé</p>
              <p className="text-white text-xl font-display font-bold mt-0.5">{grandTotal.toFixed(2)}€</p>
            </div>
          </div>

          {[
            { icon: MapPin, label: 'Livraison à', value: form.address },
            { icon: Phone, label: 'Contact', value: form.phone },
            {
              icon: method === 'online' ? CreditCard : Banknote,
              label: 'Paiement',
              value: method === 'online' ? 'En ligne (carte bancaire)' : 'Espèces à la livraison',
            },
          ].map(({ icon: Ico, label, value }) => (
            <div key={label} className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                <Ico size={13} className="text-primary" />
              </div>
              <div className="min-w-0">
                <p className="text-white/30 text-[9px] uppercase tracking-widest">{label}</p>
                <p className="text-white/80 text-xs font-medium leading-tight">{value}</p>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Delivery tracking steps */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65 }}
          className="rounded-2xl border border-white/8 bg-white/[0.025] p-5 mb-6"
        >
          <p className="text-[9px] uppercase tracking-[0.2em] font-bold text-white/30 mb-4 text-left">Suivi de commande</p>
          <div className="flex items-center justify-between">
            {steps.map((s, i) => (
              <div key={i} className="flex flex-col items-center gap-1.5 flex-1">
                <motion.div
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.7 + i * 0.12 }}
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-lg transition-all
                    ${s.done ? 'bg-green-500/20 border border-green-500/40' : s.active ? 'bg-primary/20 border border-primary/40 shadow-[0_0_12px_rgba(193,18,31,0.3)]' : 'bg-white/5 border border-white/10'}`}
                >
                  <span>{s.icon}</span>
                </motion.div>
                <span className={`text-[9px] font-bold text-center leading-tight ${s.done ? 'text-green-400' : s.active ? 'text-primary' : 'text-white/25'}`}>
                  {s.label}
                </span>
                {i < steps.length - 1 && (
                  <div className="absolute" style={{ display: 'none' }} />
                )}
              </div>
            ))}
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="mt-4 flex items-center justify-center gap-2 text-primary text-xs font-semibold"
          >
            <motion.div animate={{ scale: [1, 1.3, 1] }} transition={{ duration: 1.5, repeat: Infinity }}>
              <Clock size={12} />
            </motion.div>
            Temps estimé : <strong>20–40 min</strong>
          </motion.div>
        </motion.div>

        {/* Star rating prompt */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="rounded-2xl border border-yellow-500/20 bg-yellow-500/5 p-4 mb-6"
        >
          <p className="text-white/60 text-xs mb-2">Vous avez aimé ? Notez-nous sur Google Maps 🙏</p>
          <div className="flex items-center justify-center gap-1">
            {[1, 2, 3, 4, 5].map(s => (
              <motion.a
                key={s}
                href="https://www.google.com/maps/place/L'Escale+de+Bercy"
                target="_blank" rel="noreferrer"
                whileHover={{ scale: 1.3, y: -3 }}
                whileTap={{ scale: 0.9 }}
                transition={{ type: 'spring', stiffness: 400 }}
              >
                <Star size={22} className="text-yellow-400 fill-yellow-400 drop-shadow-[0_0_6px_rgba(250,204,21,0.5)]" />
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Back home button */}
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}
          whileHover={{ scale: 1.04, y: -2 }}
          whileTap={{ scale: 0.97 }}
          onClick={onBack}
          className="w-full flex items-center justify-center gap-3 px-8 py-4 rounded-2xl font-bold text-base
            bg-gradient-to-r from-primary to-red-600 text-white
            shadow-[0_10px_40px_rgba(193,18,31,0.4)] hover:shadow-[0_15px_50px_rgba(193,18,31,0.6)]
            transition-all duration-300"
        >
          <Home size={18} />
          Retour à l'accueil
        </motion.button>
      </motion.div>
    </>
  );
}

// ─── Main CheckoutPage ────────────────────────────────────────────────────────
interface CheckoutPageProps {
  onBack: () => void;
}

export default function CheckoutPage({ onBack }: CheckoutPageProps) {
  const { state, cartTotal, dispatch } = useOrder();
  const { cart } = state;

  const [step, setStep] = useState<Step>('method');
  const [method, setMethod] = useState<PaymentMethod>(null);
  const [form, setForm] = useState<FormData>(EMPTY_FORM);
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [processing, setProcessing] = useState(false);
  const [savedInfo, setSavedInfo] = useState<FormData | null>(null);
  const [showPrefill, setShowPrefill] = useState(false);
  const [saveInfo, setSaveInfo] = useState(true);
  const orderId = useOrderId();

  // Check for saved info on step 2
  useEffect(() => {
    if (step === 'details') {
      const s = loadFromStorage();
      if (s && s.name) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setSavedInfo(s);
        setShowPrefill(true);
      }
    }
  }, [step]);

  const updateForm = (key: keyof FormData) => (v: string) => {
    setForm(f => ({ ...f, [key]: v }));
    if (errors[key]) setErrors(e => ({ ...e, [key]: '' }));
  };

  const validateDetails = () => {
    const e: Partial<FormData> = {};
    if (!form.name.trim()) e.name = 'Requis';
    if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < 10) e.phone = 'Numéro invalide';
    if (!form.address.trim()) e.address = 'Requis';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleConfirm = async () => {
    if (!validateDetails()) { setStep('details'); return; }
    setProcessing(true);
    if (saveInfo) saveToStorage(form);
    await new Promise(r => setTimeout(r, 2000));
    setProcessing(false);
    setStep('success');
    dispatch({ type: 'CLEAR_CART' });
    dispatch({ type: 'CLEAR_BUILDER' });
  };

  const goBack = () => {
    if (step === 'success' || step === 'method') {
      onBack();
    } else if (step === 'details') {
      setStep('method');
    } else {
      setStep('details');
    }
  };

  const deliveryFee = cartTotal > 20 ? 0 : 2.5;
  const grandTotal = cartTotal + deliveryFee;

  const slideVariants = {
    enter: (dir: number) => ({ opacity: 0, x: dir * 32, filter: 'blur(6px)' }),
    center: { opacity: 1, x: 0, filter: 'blur(0px)' },
    exit: (dir: number) => ({ opacity: 0, x: dir * -32, filter: 'blur(6px)' }),
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[200] bg-[#070707] overflow-y-auto"
    >
      {/* Ambient */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
        <div className="absolute top-[-100px] left-[15%] w-[500px] h-[500px] rounded-full bg-primary/6 blur-[160px]" />
        <div className="absolute bottom-[-80px] right-[10%] w-[400px] h-[400px] rounded-full bg-orange-600/5 blur-[130px]" />
        {step === 'success' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute inset-0 bg-green-500/3 blur-[200px] rounded-full" />
        )}
      </div>

      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Top bar */}
        <div className="sticky top-0 z-20 bg-[#070707]/85 backdrop-blur-2xl border-b border-white/5 px-4 sm:px-8 py-4 flex items-center gap-3">
          {step !== 'success' && (
            <motion.button
              whileHover={{ x: -3 }}
              whileTap={{ scale: 0.92 }}
              onClick={goBack}
              className="w-10 h-10 rounded-full border border-white/8 flex items-center justify-center text-white/50 hover:text-white hover:border-primary/40 transition-all"
            >
              <ArrowLeft size={17} />
            </motion.button>
          )}

          <div className="flex-1">
            <h1 className="font-display text-base sm:text-lg text-white leading-tight">
              {step === 'success' ? '🎉 Commande passée !' : 'Finaliser ma commande'}
            </h1>
            {step !== 'success' && (
              <p className="text-white/30 text-[10px] mt-0.5 font-mono">
                {cart.length} article{cart.length > 1 ? 's' : ''} · <span className="text-primary">{grandTotal.toFixed(2)}€</span>
              </p>
            )}
          </div>

          <div className="flex items-center gap-2 ml-auto">
            <motion.div
              animate={{ scale: [1, 1.4, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1.5 h-1.5 rounded-full bg-primary"
            />
            <span className="text-white/30 text-[10px] font-bold tracking-widest uppercase hidden sm:block">L'Escale de Bercy</span>
          </div>
        </div>

        {/* Main */}
        <div className="flex-1 flex flex-col lg:flex-row max-w-5xl mx-auto w-full px-4 sm:px-8 py-8 lg:py-12 pb-24 lg:pb-12 gap-0 lg:gap-0">

          {/* Left: Steps */}
          <div className="flex-1 lg:pr-12 lg:border-r lg:border-white/5">
            {step !== 'success' && <StepIndicator current={step} />}

            <AnimatePresence mode="wait" custom={1}>

              {/* Step 1 — method */}
              {step === 'method' && (
                <motion.div key="method" custom={1} variants={slideVariants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}>
                  <h2 className="font-display text-3xl sm:text-4xl text-white mb-1.5">
                    Comment voulez-vous <span className="text-primary">payer ?</span>
                  </h2>
                  <p className="text-white/35 text-sm mb-7">Sécurisé · Rapide · Flexible</p>

                  <div className="space-y-3 mb-8">
                    <MethodCard
                      icon={CreditCard} title="Paiement en ligne"
                      subtitle="Carte bancaire · Apple Pay · Google Pay"
                      badge="Recommandé" color="#06C167"
                      features={['🔒 SSL 256-bit', '⚡ Traitement immédiat', '🔄 Remboursable']}
                      selected={method === 'online'} onClick={() => setMethod('online')}
                    />
                    <MethodCard
                      icon={Banknote} title="Paiement à la livraison"
                      subtitle="En espèces à la réception de votre colis"
                      color="#FF6B35"
                      features={['🛵 Payez le livreur', '📦 Vérifiez avant de payer', '⏱ 20–40 min']}
                      selected={method === 'cash'} onClick={() => setMethod('cash')}
                    />
                  </div>

                  <motion.button
                    whileHover={method ? { scale: 1.02, y: -1 } : {}}
                    whileTap={method ? { scale: 0.98 } : {}}
                    disabled={!method}
                    onClick={() => setStep('details')}
                    className="w-full flex items-center justify-between px-6 py-4.5 rounded-2xl font-bold text-base transition-all duration-300
                      disabled:opacity-25 disabled:cursor-not-allowed"
                    style={method ? {
                      background: 'linear-gradient(135deg, #C1121F, #E63946)',
                      boxShadow: '0 10px 32px rgba(193,18,31,0.4), 0 2px 8px rgba(0,0,0,0.3)',
                      color: 'white',
                    } : { background: 'rgba(255,255,255,0.05)', color: 'rgba(255,255,255,0.3)', border: '1px solid rgba(255,255,255,0.08)' }}
                  >
                    <span>Continuer vers la livraison</span>
                    <ChevronRight size={20} />
                  </motion.button>
                </motion.div>
              )}

              {/* Step 2 — details */}
              {step === 'details' && (
                <motion.div key="details" custom={1} variants={slideVariants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}>
                  <h2 className="font-display text-3xl sm:text-4xl text-white mb-1.5">
                    Où vous <span className="text-primary">livrer ?</span>
                  </h2>
                  <p className="text-white/35 text-sm mb-6">Ces informations restent confidentielles</p>

                  <AnimatePresence>
                    {showPrefill && savedInfo && (
                      <PrefillBanner
                        saved={savedInfo}
                        onAccept={() => { setForm(savedInfo); setShowPrefill(false); }}
                        onDismiss={() => setShowPrefill(false)}
                      />
                    )}
                  </AnimatePresence>

                  <div className="space-y-4 mb-6">
                    <Field label="Nom complet" icon={User} value={form.name} onChange={updateForm('name')} placeholder="Mohamed El Amrani" required error={errors.name} />
                    <Field label="Téléphone" icon={Phone} value={form.phone} onChange={updateForm('phone')} type="tel" placeholder="+33 6 12 34 56 78" required error={errors.phone} />
                    <Field label="Email (facultatif)" icon={Mail} value={form.email} onChange={updateForm('email')} type="email" placeholder="votre@email.com" />
                    <Field label="Adresse de livraison" icon={MapPin} value={form.address} onChange={updateForm('address')} placeholder="8 Rue de Dijon, 75012 Paris" required error={errors.address} />

                    <div>
                      <label className="text-[10px] uppercase tracking-[0.15em] font-bold text-white/35 mb-1.5 flex items-center gap-1.5">
                        <Clock size={9} />Note pour le livreur
                      </label>
                      <textarea value={form.note} onChange={e => updateForm('note')(e.target.value)} rows={2}
                        placeholder="Digicode, étage, instructions..."
                        className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 text-white/80 text-sm placeholder-white/20 focus:outline-none focus:border-primary/50 transition-all resize-none" />
                    </div>
                  </div>

                  {/* Save info checkbox */}
                  <label className="flex items-center gap-3 cursor-pointer group mb-6 p-3 rounded-xl border border-white/6 bg-white/[0.025] hover:border-primary/20 transition-all">
                    <div
                      onClick={() => setSaveInfo(!saveInfo)}
                      className={`w-5 h-5 rounded-md border-2 flex items-center justify-center shrink-0 transition-all duration-200 cursor-pointer
                        ${saveInfo ? 'bg-primary border-primary' : 'border-white/20 bg-white/5'}`}
                    >
                      {saveInfo && <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}><CheckCircle2 size={12} className="text-white" /></motion.div>}
                    </div>
                    <div className="min-w-0">
                      <p className="text-white/70 text-xs font-semibold">Sauvegarder mes informations</p>
                      <p className="text-white/30 text-[10px]">Remplissage automatique à la prochaine commande</p>
                    </div>
                  </label>

                  <motion.button
                    whileHover={{ scale: 1.02, y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => { if (validateDetails()) setStep('confirm'); }}
                    className="w-full flex items-center justify-between px-6 py-4 rounded-2xl font-bold text-base text-white transition-all duration-300"
                    style={{ background: 'linear-gradient(135deg, #C1121F, #E63946)', boxShadow: '0 10px 32px rgba(193,18,31,0.4)' }}
                  >
                    <span>Récapitulatif</span>
                    <ChevronRight size={20} />
                  </motion.button>
                </motion.div>
              )}

              {/* Step 3 — confirm */}
              {step === 'confirm' && (
                <motion.div key="confirm" custom={1} variants={slideVariants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}>
                  <h2 className="font-display text-3xl sm:text-4xl text-white mb-1.5">
                    Tout est <span className="text-primary">correct ?</span>
                  </h2>
                  <p className="text-white/35 text-sm mb-7">Vérifiez avant de confirmer</p>

                  {/* Info recap */}
                  <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-4 mb-4 space-y-3">
                    {[
                      { icon: User, label: 'Nom', value: form.name },
                      { icon: Phone, label: 'Téléphone', value: form.phone },
                      { icon: MapPin, label: 'Adresse', value: form.address },
                      {
                        icon: method === 'online' ? CreditCard : Banknote,
                        label: 'Paiement',
                        value: method === 'online' ? '💳 En ligne (carte/Apple Pay)' : '💵 Espèces à la livraison',
                      },
                    ].map(({ icon: Ico, label, value }) => (
                      <div key={label} className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/15 flex items-center justify-center shrink-0">
                          <Ico size={13} className="text-primary" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-white/25 text-[9px] uppercase tracking-widest">{label}</p>
                          <p className="text-white/80 text-sm font-medium leading-tight truncate">{value}</p>
                        </div>
                        <button onClick={() => setStep('details')} className="ml-auto text-[9px] text-primary/60 hover:text-primary uppercase tracking-widest font-bold shrink-0">
                          Modifier
                        </button>
                      </div>
                    ))}
                  </div>

                  {/* Card input for online */}
                  {method === 'online' && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="rounded-2xl border border-white/8 bg-white/[0.025] p-4 mb-4"
                    >
                      <p className="text-[9px] uppercase tracking-[0.2em] font-bold text-white/30 mb-3 flex items-center gap-1.5">
                        <Lock size={9} className="text-primary/60" />Carte bancaire
                      </p>
                      <div className="space-y-2.5">
                        <div className="relative">
                          <input type="text" placeholder="1234 5678 9012 3456" maxLength={19}
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-white/20 focus:outline-none focus:border-primary/40 transition-all" />
                          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex gap-1 text-base opacity-40">💳</div>
                        </div>
                        <div className="grid grid-cols-2 gap-2.5">
                          <input type="text" placeholder="MM / AA"
                            className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-white/20 focus:outline-none focus:border-primary/40 transition-all" />
                          <input type="text" placeholder="CVV" maxLength={3}
                            className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-white/20 focus:outline-none focus:border-primary/40 transition-all" />
                        </div>
                      </div>
                      <div className="mt-2.5 flex items-center gap-1.5 text-white/20 text-[10px]">
                        <Shield size={9} className="text-green-400/60" />Paiement chiffré 256-bit SSL · Données sécurisées
                      </div>
                    </motion.div>
                  )}

                  {/* Confirm button */}
                  <motion.button
                    whileHover={!processing ? { scale: 1.02, y: -1 } : {}}
                    whileTap={!processing ? { scale: 0.98 } : {}}
                    onClick={handleConfirm}
                    disabled={processing}
                    className="w-full flex items-center justify-center gap-3 px-6 py-5 rounded-2xl font-bold text-lg text-white transition-all duration-300 disabled:opacity-70"
                    style={{ background: 'linear-gradient(135deg, #C1121F, #E63946)', boxShadow: processing ? 'none' : '0 12px 40px rgba(193,18,31,0.45)' }}
                  >
                    {processing ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 0.75, repeat: Infinity, ease: 'linear' }}
                          className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                        />
                        Traitement en cours…
                      </>
                    ) : (
                      <>
                        {method === 'online' ? <Lock size={18} /> : <Banknote size={18} />}
                        {method === 'online' ? `Payer ${grandTotal.toFixed(2)}€ maintenant` : 'Confirmer la commande'}
                        <Zap size={16} className="opacity-70" />
                      </>
                    )}
                  </motion.button>
                </motion.div>
              )}

              {/* Step 4 — success */}
              {step === 'success' && (
                <motion.div key="success" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
                  <SuccessScreen
                    orderId={orderId}
                    form={form}
                    method={method}
                    grandTotal={grandTotal}
                    onBack={onBack}
                  />
                </motion.div>
              )}

            </AnimatePresence>
          </div>

          {/* Right: Order summary */}
          {step !== 'success' && (
            <motion.div
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.4 }}
              className="lg:w-80 xl:w-96 lg:pl-12 mt-10 lg:mt-0"
            >
              <OrderSummary cartTotal={cartTotal} deliveryFee={deliveryFee} grandTotal={grandTotal} />
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
