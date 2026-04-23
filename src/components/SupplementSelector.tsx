import { useOrder } from '../context/OrderContext';
import { getSupplementsByCategory } from '../data/builderData';
import { motion } from 'framer-motion';

const listVariants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: { staggerChildren: 0.08 }
    }
};

const itemVariants: import('framer-motion').Variants = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
};

export default function SupplementSelector() {
    const { state, dispatch } = useOrder();
    const { selectedCategory, selectedItem, selectedSupplements, isMenu } = state.builder;

    if (!selectedCategory || !selectedItem) return null;

    const availableSupplements = getSupplementsByCategory(selectedCategory);
    const hasMenuOption = selectedItem.menuPrice !== null && selectedItem.menuPrice !== undefined
        && selectedItem.price !== null && selectedItem.price !== undefined;

    const basePrice = isMenu && selectedItem.menuPrice ? selectedItem.menuPrice : (selectedItem.price ?? selectedItem.menuPrice ?? 0);
    const supplementsTotal = selectedSupplements.reduce((sum, s) => sum + s.price, 0);
    const currentTotal = basePrice + supplementsTotal;

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="space-y-10 pb-36"
        >
            {/* Header */}
            <div className="flex items-center gap-6 border-b border-zinc-800 pb-6">
                <button
                    onClick={() => dispatch({ type: 'BACK_STEP' })}
                    className="w-14 h-14 rounded-full border border-zinc-700 flex items-center justify-center hover:bg-zinc-800 hover:border-zinc-600 transition-colors active:scale-90 text-zinc-400 hover:text-white shrink-0"
                    aria-label="Retour"
                >
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                    </svg>
                </button>
                <div>
                    <p className="text-[10px] font-bold text-red-500 uppercase tracking-[0.2em] mb-1">
                        AJUSTEZ VOTRE {selectedItem.name}
                    </p>
                    <h2 className="font-heading text-4xl lg:text-5xl tracking-wide uppercase text-white">Personnalisez</h2>
                </div>
            </div>

            <motion.div variants={listVariants} initial="hidden" animate="show" className="space-y-8">
                {/* Menu Toggle */}
                {hasMenuOption && (
                    <motion.button
                        variants={itemVariants}
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.98 }}
                        className={`w-full text-left p-6 sm:p-8 rounded-2xl border transition-all cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-6 relative overflow-hidden
              ${isMenu
                                ? 'bg-red-600 border-red-500 shadow-[0_0_30px_rgba(220,38,38,0.2)] text-white'
                                : 'bg-[#18181b] border-zinc-800 hover:border-zinc-600 text-white'}`}
                        onClick={() => dispatch({ type: 'SET_MENU_OPTION', payload: !isMenu })}
                    >
                        <div className="flex items-center gap-6 relative z-10">
                            <div className={`w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all duration-300 shadow-lg shrink-0
                                ${isMenu ? 'border-white bg-white scale-110' : 'border-zinc-700 bg-zinc-800 group-hover:border-zinc-500'}`}>
                                {isMenu ? (
                                    <svg className="w-6 h-6 text-red-600 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                    </svg>
                                ) : (
                                    <svg className="w-6 h-6 text-zinc-400 group-hover:text-white transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                    </svg>
                                )}
                            </div>
                            <div>
                                <h4 className="font-heading text-2xl sm:text-3xl uppercase tracking-wide">Prendre en Menu</h4>
                                <p className={`text-xs font-medium tracking-wide mt-1 ${isMenu ? 'text-white/80' : 'text-zinc-500'}`}>
                                    {selectedItem.notes || 'INCLUT FRITES & BOISSON'}
                                </p>
                            </div>
                        </div>

                        <div className="text-right pl-14 sm:pl-0 relative z-10">
                            <span className="font-heading text-3xl sm:text-4xl tracking-wide block">
                                {selectedItem.menuPrice?.toFixed(2)}€
                            </span>
                            <p className={`text-[10px] uppercase tracking-[0.15em] font-bold mt-1 ${isMenu ? 'text-white/70' : 'text-red-500'}`}>
                                PLAT SEUL : {selectedItem.price?.toFixed(2)}€
                            </p>
                        </div>
                    </motion.button>
                )}

                {/* Supplements Grid */}
                {availableSupplements.length > 0 && (
                    <div className="space-y-6 pt-4">
                        <h3 className="font-heading text-2xl sm:text-3xl tracking-wider text-white opacity-90 pl-4 border-l-4 border-red-600">
                            Extras & Sauces
                        </h3>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {availableSupplements.map((sup) => {
                                const isSelected = selectedSupplements.some(s => s.id === sup.id);
                                return (
                                    <motion.button
                                        variants={itemVariants}
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        key={sup.id}
                                        onClick={() => dispatch({ type: 'TOGGLE_SUPPLEMENT', payload: sup })}
                                        className={`group w-full p-3 sm:p-4 rounded-2xl border text-left flex items-center justify-between gap-2 sm:gap-3 transition-all overflow-hidden
                      ${isSelected
                                                ? 'bg-zinc-800 border-red-500 shadow-[0_0_20px_rgba(220,38,38,0.15)]'
                                                : 'bg-[#18181b] border-zinc-800 hover:border-zinc-600'
                                            }`}
                                    >
                                        <div className="flex items-center gap-2 flex-1 min-w-0">
                                            {sup.emoji && (
                                                <span className="text-2xl sm:text-3xl drop-shadow-md shrink-0">{sup.emoji}</span>
                                            )}
                                            <div className="flex flex-col min-w-0 flex-1 justify-center">
                                                <span className={`font-heading text-lg sm:text-xl uppercase tracking-normal whitespace-nowrap transition-colors ${isSelected ? 'text-white' : 'text-zinc-200 group-hover:text-white'}`}>
                                                    {sup.name}
                                                </span>
                                                {sup.description && (
                                                    <p className="text-[9px] sm:text-[10px] font-bold text-zinc-500 mt-0.5 uppercase tracking-wide truncate">
                                                        {sup.description}
                                                    </p>
                                                )}
                                                <span className={`font-heading text-sm sm:text-base mt-0.5 transition-colors ${isSelected ? 'text-red-400' : 'text-zinc-500 group-hover:text-zinc-400'}`}>
                                                    {sup.price > 0 ? `+${sup.price.toFixed(2)}€` : 'GRATUIT'}
                                                </span>
                                            </div>
                                        </div>

                                        <div className="shrink-0 pl-1">
                                            <div className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full border flex items-center justify-center transition-all duration-300
                                                ${isSelected ? 'border-red-500 bg-red-600 scale-110 shadow-[0_0_15px_rgba(220,38,38,0.4)]' : 'border-zinc-700 bg-zinc-800 group-hover:border-zinc-500'}`}
                                            >
                                                {isSelected ? (
                                                    <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                                    </svg>
                                                ) : (
                                                    <svg className="w-4 h-4 sm:w-5 sm:h-5 text-zinc-400 group-hover:text-white transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                                    </svg>
                                                )}
                                            </div>
                                        </div>
                                    </motion.button>
                                );
                            })}
                        </div>
                    </div>
                )}
            </motion.div>

            {/* Responsive Action Footer */}
            <div className="sticky bottom-0 -mx-6 md:-mx-12 lg:-mx-16 px-6 md:px-12 lg:px-16 pb-6 pt-4 mt-8 bg-[#09090b]/95 backdrop-blur-xl border-t border-zinc-800 z-40">
                <div className="flex items-center justify-between gap-4">
                    <div className="flex flex-col">
                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-red-500">Sous-Total</span>
                        <span className="font-heading text-3xl sm:text-4xl tracking-wide text-white">
                            {currentTotal.toFixed(2)}€
                        </span>
                    </div>

                    <button
                        onClick={() => dispatch({ type: 'GO_TO_STEP', payload: 3 })}
                        className="btn-red px-8 py-4 text-lg sm:text-xl shadow-[0_10px_30px_rgba(220,38,38,0.3)] hover:shadow-[0_10px_40px_rgba(220,38,38,0.5)] transition-shadow"
                    >
                        CHOISIR BOISSON →
                    </button>
                </div>
            </div>
        </motion.div>
    );
}
