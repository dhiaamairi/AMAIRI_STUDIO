import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, ShoppingCart, ChevronRight, Check } from 'lucide-react';
import type { MenuItem } from '../data/menuData';
import { getDisplayPrice } from '../data/menuData';
import { useOrder } from '../context/OrderContext';

// ─── Customization options per category ────────────────────────────────────
const SAUCE_OPTIONS = ['Sauce Fromagère', 'Sauce Algérienne', 'Sauce Blanche', 'Sauce Piquante', 'Sauce Barbecue', 'Ketchup', 'Mayonnaise'];
const BREAD_OPTIONS = ['Pain Classique', 'Pain Sésame', 'Pain Brioche', 'Wrap', 'Baguette'];
const EXTRA_MEAT_OPTIONS = ['+ Steak haché (+1.50€)', '+ Escalope (+2.00€)', '+ Merguez (+1.00€)', '+ Chicken (+1.50€)', '+ Kebab (+1.50€)'];
const EXTRA_TOPPING_OPTIONS = ['+ Cheddar (+0.50€)', '+ Œuf (+0.50€)', '+ Oignons frits (+0.50€)', '+ Bacon dinde (+0.80€)', '+ Champignons (+0.50€)', '+ Avocat (+1.00€)'];
const SIZE_OPTIONS: Record<string, { label: string; delta: number }[]> = {
  Pizza: [
    { label: 'Petite (26cm)', delta: -2 },
    { label: 'Moyenne (33cm)', delta: 0 },
    { label: 'Grande (45cm)', delta: 4 },
  ],
  Tacos: [
    { label: 'M — 1 viande', delta: 0 },
    { label: 'L — 2 viandes', delta: 1.5 },
    { label: 'XL — 3 viandes', delta: 3 },
  ],
};
const COOKING_OPTIONS = ['À point', 'Bien cuit', 'Saignant'];

// ─── Extract price delta from a string like "+ Steak haché (+1.50€)" ────────
function extractDelta(label: string): number {
  const match = label.match(/\(([+-]?[\d.]+)€\)/);
  if (!match) return 0;
  return parseFloat(match[1]);
}

// ─── Determine which customization groups to show ───────────────────────────
interface CustomGroups {
  showSauce: boolean;
  showBread: boolean;
  showExtraMeat: boolean;
  showExtraTopping: boolean;
  showCooking: boolean;
  sizeOptions: { label: string; delta: number }[] | null;
}

function getGroupsForCategory(category: string): CustomGroups {
  const cat = category.toLowerCase();
  return {
    showSauce: ['burgers', 'tacos', 'tortillas', 'sandwichs', 'paninis'].some(c => cat.includes(c)),
    showBread: ['burgers', 'sandwichs', 'paninis'].some(c => cat.includes(c)),
    showExtraMeat: ['burgers', 'tacos', 'tortillas', 'sandwichs', 'assiettes', 'couscous'].some(c => cat.includes(c)),
    showExtraTopping: ['burgers', 'pizzas', 'tacos', 'tortillas', 'sandwichs'].some(c => cat.includes(c)),
    showCooking: ['burgers', 'assiettes', 'couscous', 'sandwichs'].some(c => cat.includes(c)),
    sizeOptions: cat.includes('pizza') ? SIZE_OPTIONS['Pizza'] : cat.includes('tacos') ? SIZE_OPTIONS['Tacos'] : null,
  };
}

// ─── Multi-select chip component ─────────────────────────────────────────────
function ChipGroup({
  label, icon, options, selected, onToggle, max,
}: {
  label: string; icon: string; options: string[]; selected: string[];
  onToggle: (v: string) => void; max?: number;
}) {
  return (
    <div className="mb-6">
      <p className="text-white/60 text-xs uppercase tracking-widest font-semibold mb-3 flex items-center gap-2">
        <span>{icon}</span>{label}
        {max && <span className="text-white/30 normal-case tracking-normal font-normal">(max {max})</span>}
      </p>
      <div className="flex flex-wrap gap-2">
        {options.map(opt => {
          const active = selected.includes(opt);
          return (
            <motion.button
              key={opt}
              whileTap={{ scale: 0.94 }}
              onClick={() => onToggle(opt)}
              disabled={!active && max !== undefined && selected.length >= max}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 border
                ${active
                  ? 'bg-primary border-primary text-white shadow-[0_0_15px_rgba(193,18,31,0.4)]'
                  : 'bg-white/5 border-white/10 text-white/60 hover:border-primary/40 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed'
                }`}
            >
              {active && <Check size={10} />}
              {opt}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

// ─── Single-select chips ──────────────────────────────────────────────────────
function RadioGroup({
  label, icon, options, selected, onChange,
}: {
  label: string; icon: string; options: string[]; selected: string; onChange: (v: string) => void;
}) {
  return (
    <div className="mb-6">
      <p className="text-white/60 text-xs uppercase tracking-widest font-semibold mb-3 flex items-center gap-2">
        <span>{icon}</span>{label}
      </p>
      <div className="flex flex-wrap gap-2">
        {options.map(opt => {
          const active = selected === opt;
          return (
            <motion.button
              key={opt}
              whileTap={{ scale: 0.94 }}
              onClick={() => onChange(opt)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 border
                ${active
                  ? 'bg-primary border-primary text-white shadow-[0_0_15px_rgba(193,18,31,0.4)]'
                  : 'bg-white/5 border-white/10 text-white/60 hover:border-primary/40 hover:text-white'
                }`}
            >
              {active && <Check size={10} />}
              {opt}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

// ─── Main Modal ───────────────────────────────────────────────────────────────
interface CustomizeModalProps {
  item: MenuItem | null;
  onClose: () => void;
}

export default function CustomizeModal({ item, onClose }: CustomizeModalProps) {
  const { dispatch } = useOrder();

  // choices
  const [sauces, setSauces] = useState<string[]>([]);
  const [bread, setBread] = useState('Pain Classique');
  const [extraMeats, setExtraMeats] = useState<string[]>([]);
  const [extraToppings, setExtraToppings] = useState<string[]>([]);
  const [cooking, setCooking] = useState('À point');
  const [selectedSize, setSelectedSize] = useState<{ label: string; delta: number } | null>(null);
  const [qty, setQty] = useState(1);
  const [specialNote, setSpecialNote] = useState('');
  const [added, setAdded] = useState(false);

  // Reset on item change
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSauces([]);
    setBread('Pain Classique');
    setExtraMeats([]);
    setExtraToppings([]);
    setCooking('À point');
    setSelectedSize(null);
    setQty(1);
    setSpecialNote('');
    setAdded(false);
  }, [item]);

  if (!item) return null;

  const groups = getGroupsForCategory(item.category);
  const basePrice = getDisplayPrice(item);

  // Compute extra cost from extras
  const extraCost =
    [...extraMeats, ...extraToppings].reduce((sum, v) => sum + extractDelta(v), 0) +
    (selectedSize ? selectedSize.delta : 0);

  const unitPrice = basePrice + extraCost;
  const totalPrice = unitPrice * qty;

  const toggle = (arr: string[], val: string): string[] =>
    arr.includes(val) ? arr.filter(x => x !== val) : [...arr, val];

  const handleAddToCart = () => {
    const customNote = [
      bread !== 'Pain Classique' ? `Pain: ${bread}` : '',
      sauces.length ? `Sauces: ${sauces.join(', ')}` : '',
      extraMeats.length ? `Viandes sup.: ${extraMeats.join(', ')}` : '',
      extraToppings.length ? `Extras: ${extraToppings.join(', ')}` : '',
      groups.showCooking ? `Cuisson: ${cooking}` : '',
      selectedSize ? `Taille: ${selectedSize.label}` : '',
      specialNote ? `Note: ${specialNote}` : '',
    ].filter(Boolean).join(' | ');

    for (let i = 0; i < qty; i++) {
      dispatch({
        type: 'ADD_TO_CART_DIRECT',
        payload: {
          id: `${item.id}-custom-${Date.now()}-${i}`,
          category: item.category?.toLowerCase().split(' ')[0] || 'autres',
          subcategory: item.category || '',
          name: item.name + (customNote ? ` (${customNote})` : ''),
          ingredients: item.ingredients || '',
          price: unitPrice,
          menuPrice: item.price_menu ?? null,
          isPopular: item.is_popular,
          emoji: undefined,
        }
      });
    }

    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      onClose();
    }, 1200);
  };

  return (
    <AnimatePresence>
      {item && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
          />

          {/* Modal panel */}
          <motion.div
            initial={{ opacity: 0, y: 60, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed inset-x-4 bottom-4 top-[6vh] sm:inset-auto sm:bottom-auto sm:top-1/2 sm:left-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 sm:w-full sm:max-w-xl z-50 flex flex-col"
          >
            <div className="relative flex flex-col h-full max-h-[92vh] bg-[#0f0f0f] border border-white/10 rounded-2xl sm:rounded-3xl overflow-hidden shadow-[0_40px_120px_rgba(0,0,0,0.8)]">

              {/* Hero image + close */}
              <div className="relative h-44 sm:h-52 shrink-0 overflow-hidden">
                <img
                  src={item.image_url}
                  alt={item.name}
                  className="w-full h-full object-cover brightness-75"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f] via-black/40 to-transparent" />

                {/* Title overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5">
                  <span className="text-primary text-[10px] uppercase tracking-[0.2em] font-bold">{item.category}</span>
                  <h2 className="font-display text-xl sm:text-2xl text-white leading-tight">{item.name}</h2>
                  {item.ingredients && (
                    <p className="text-white/50 text-xs mt-0.5 line-clamp-1">{item.ingredients}</p>
                  )}
                </div>

                <button
                  onClick={onClose}
                  className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/60 backdrop-blur-md border border-white/10 flex items-center justify-center text-white/70 hover:text-white hover:bg-black/80 transition-colors"
                >
                  <X size={16} />
                </button>

                {/* Price badge */}
                <div className="absolute top-3 left-3 bg-black/70 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-xl">
                  <span className="font-display text-xl text-primary">{basePrice.toFixed(2)}</span>
                  <span className="text-white/50 text-sm">€</span>
                </div>
              </div>

              {/* Scrollable options */}
              <div className="flex-1 overflow-y-auto px-4 sm:px-5 py-5 space-y-1 scrollbar-hide">

                {/* Size / format */}
                {groups.sizeOptions && (
                  <div className="mb-6">
                    <p className="text-white/60 text-xs uppercase tracking-widest font-semibold mb-3 flex items-center gap-2">
                      <span>📐</span>Taille
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {groups.sizeOptions.map(opt => {
                        const active = selectedSize?.label === opt.label;
                        return (
                          <motion.button
                            key={opt.label}
                            whileTap={{ scale: 0.94 }}
                            onClick={() => setSelectedSize(active ? null : opt)}
                            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 border
                              ${active
                                ? 'bg-primary border-primary text-white shadow-[0_0_15px_rgba(193,18,31,0.4)]'
                                : 'bg-white/5 border-white/10 text-white/60 hover:border-primary/40 hover:text-white'
                              }`}
                          >
                            {active && <Check size={10} />}
                            {opt.label}
                            {opt.delta !== 0 && (
                              <span className="opacity-60">({opt.delta > 0 ? '+' : ''}{opt.delta.toFixed(2)}€)</span>
                            )}
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Bread */}
                {groups.showBread && (
                  <RadioGroup label="Pain" icon="🥖" options={BREAD_OPTIONS} selected={bread} onChange={setBread} />
                )}

                {/* Sauces */}
                {groups.showSauce && (
                  <ChipGroup label="Sauces" icon="🥫" options={SAUCE_OPTIONS} selected={sauces} onToggle={v => setSauces(prev => toggle(prev, v))} max={3} />
                )}

                {/* Extra meats */}
                {groups.showExtraMeat && (
                  <ChipGroup label="Viandes supplémentaires" icon="🥩" options={EXTRA_MEAT_OPTIONS} selected={extraMeats} onToggle={v => setExtraMeats(prev => toggle(prev, v))} max={2} />
                )}

                {/* Extra toppings */}
                {groups.showExtraTopping && (
                  <ChipGroup label="Extras & Garnitures" icon="🧀" options={EXTRA_TOPPING_OPTIONS} selected={extraToppings} onToggle={v => setExtraToppings(prev => toggle(prev, v))} max={4} />
                )}

                {/* Cooking */}
                {groups.showCooking && (
                  <RadioGroup label="Cuisson" icon="🔥" options={COOKING_OPTIONS} selected={cooking} onChange={setCooking} />
                )}

                {/* Special note */}
                <div className="mb-4">
                  <p className="text-white/60 text-xs uppercase tracking-widest font-semibold mb-3 flex items-center gap-2">
                    <span>📝</span>Note spéciale
                  </p>
                  <textarea
                    value={specialNote}
                    onChange={e => setSpecialNote(e.target.value)}
                    placeholder="Ex: Pas d'oignons, extra sauce fromagère..."
                    rows={2}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white/80 text-sm placeholder-white/25 resize-none focus:outline-none focus:border-primary/50 transition-colors"
                  />
                </div>
              </div>

              {/* Footer: qty + add */}
              <div className="shrink-0 border-t border-white/8 px-4 sm:px-5 py-4 bg-[#0a0a0a] flex items-center gap-4">
                {/* Qty */}
                <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-xl px-3 py-2">
                  <motion.button
                    whileTap={{ scale: 0.85 }}
                    onClick={() => setQty(q => Math.max(1, q - 1))}
                    className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-white/70 hover:bg-primary hover:text-white transition-colors"
                  >
                    <Minus size={12} />
                  </motion.button>
                  <span className="text-white font-bold text-base w-5 text-center">{qty}</span>
                  <motion.button
                    whileTap={{ scale: 0.85 }}
                    onClick={() => setQty(q => Math.min(20, q + 1))}
                    className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-white/70 hover:bg-primary hover:text-white transition-colors"
                  >
                    <Plus size={12} />
                  </motion.button>
                </div>

                {/* Summary */}
                {extraCost !== 0 && (
                  <div className="flex-1 text-right">
                    <p className="text-white/40 text-[10px] line-through">{(basePrice * qty).toFixed(2)}€</p>
                    <p className="text-primary text-sm font-bold">+ {extraCost.toFixed(2)}€ extras</p>
                  </div>
                )}

                {/* Add button */}
                <motion.button
                  whileTap={{ scale: 0.97 }}
                  onClick={handleAddToCart}
                  className={`flex-1 flex items-center justify-between gap-3 px-5 py-3.5 rounded-xl font-bold text-sm transition-all duration-300 ${
                    added
                      ? 'bg-green-600 text-white'
                      : 'bg-primary text-white shadow-[0_0_30px_rgba(193,18,31,0.3)] hover:shadow-[0_0_40px_rgba(193,18,31,0.5)]'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    {added ? <Check size={16} /> : <ShoppingCart size={16} />}
                    {added ? 'Ajouté !' : 'Ajouter au panier'}
                  </span>
                  <span className="bg-white/20 rounded-lg px-2.5 py-1 text-xs font-extrabold flex items-center gap-1">
                    {totalPrice.toFixed(2)}€
                    {qty > 1 && <ChevronRight size={10} />}
                  </span>
                </motion.button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
