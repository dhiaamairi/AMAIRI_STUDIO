import { motion } from 'framer-motion';
import { useOrder } from '../context/OrderContext';

export default function UpsellBanner() {
    const { state, dispatch } = useOrder();
    const { selectedItem, isMenu, selectedCategory } = state.builder;

    if (!selectedItem) return null;

    const suggestions: { text: string; emoji: string; action?: () => void }[] = [];

    // Suggest menu upgrade if not already in menu mode
    if (selectedItem.menuPrice && selectedItem.price && !isMenu) {
        const savings = (selectedItem.price + 2.00) - selectedItem.menuPrice;
        if (savings > 0) {
            suggestions.push({
                text: `Passez en Menu et économisez ${savings.toFixed(2)}€ !`,
                emoji: '💡',
                action: () => dispatch({ type: 'SET_MENU_OPTION', payload: true }),
            });
        }
    }

    // Category-specific suggestions
    if (selectedCategory === 'tacos') {
        suggestions.push({ text: 'Ajoutez du Cheddar fondu pour +0.50€', emoji: '🧀' });
    }
    if (selectedCategory === 'burgers') {
        suggestions.push({ text: 'Essayez le Hummer H3 — triple couche !', emoji: '🔥' });
    }

    if (suggestions.length === 0) return null;

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-2"
        >
            {suggestions.slice(0, 2).map((sug, i) => (
                <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-red-500/5 border border-red-500/20 cursor-pointer hover:bg-red-500/10 transition-colors"
                    onClick={sug.action}
                >
                    <span className="text-xl shrink-0">{sug.emoji}</span>
                    <p className="text-sm text-red-400 font-medium flex-1">{sug.text}</p>
                    {sug.action && (
                        <span className="text-red-500 text-xs font-bold shrink-0">→</span>
                    )}
                </motion.div>
            ))}
        </motion.div>
    );
}
